import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getInstances,
  stopInstance,
  startInstance,
  terminateInstance,
  getKeyDownloadUrl,
} from '../services/api';
import { useFlash } from '../context/FlashMessageContext';
import StatusBadge from './common/StatusBadge';
import AwsButton from './common/AwsButton';
import InstanceDetail from './InstanceDetail';
import SSHTerminal from './SSHTerminal';

/**
 * Ec2Dashboard — The main instances list view.
 *
 * Replicates the AWS EC2 Instances page with:
 * - Header with "Launch instances" button
 * - Action bar (Actions dropdown, Instance state dropdown, Refresh)
 * - Filter input
 * - Data table with selection, sorting indicators, and hover states
 * - Bottom detail panel on row selection
 * - Auto-polling every 8 seconds
 * - Confirmation modals for destructive actions
 */

/** Polling interval in milliseconds */
const POLL_INTERVAL = 8000;

export default function Ec2Dashboard() {
  const navigate = useNavigate();
  const { showFlash } = useFlash();

  // Instance data
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Selection & UI state
  const [selectedId, setSelectedId] = useState(null);
  const [filterText, setFilterText] = useState('');
  const [actionsOpen, setActionsOpen] = useState(false);
  const [stateDropdownOpen, setStateDropdownOpen] = useState(false);
  const [showTerminateModal, setShowTerminateModal] = useState(false);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Refs for click-outside handling
  const actionsRef = useRef(null);
  const stateRef = useRef(null);

  // ---- Data fetching ----

  /** Fetch all instances from the API */
  const fetchInstances = useCallback(async (isBackground = false) => {
    try {
      if (!isBackground) setLoading(true);
      else setRefreshing(true);

      const res = await getInstances();
      setInstances(res.data.instances || res.data || []);
    } catch (err) {
      console.error('Failed to fetch instances:', err);
      if (!isBackground) {
        showFlash('error', 'Failed to load instances. Is the backend running?');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [showFlash]);

  /** Initial fetch + set up polling interval (paused when terminal is open) */
  useEffect(() => {
    fetchInstances(false);

    if (showTerminal) return; // Don't poll while the SSH terminal is open

    const interval = setInterval(() => fetchInstances(true), POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchInstances, showTerminal]);

  /** Close dropdowns on outside click */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (actionsRef.current && !actionsRef.current.contains(e.target)) {
        setActionsOpen(false);
      }
      if (stateRef.current && !stateRef.current.contains(e.target)) {
        setStateDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ---- Derived state ----

  const selectedInstance = instances.find((i) => i.instanceId === selectedId);

  /** Filter instances by name or instance ID */
  const filteredInstances = instances.filter((inst) => {
    if (!filterText) return true;
    const query = filterText.toLowerCase();
    return (
      (inst.name || '').toLowerCase().includes(query) ||
      (inst.instanceId || '').toLowerCase().includes(query) ||
      (inst.state || '').toLowerCase().includes(query)
    );
  });

  // ---- Actions ----

  const handleRefresh = () => fetchInstances(true);

  const handleStop = async () => {
    if (!selectedInstance) return;
    setActionLoading(true);
    setActionsOpen(false);
    setStateDropdownOpen(false);
    try {
      await stopInstance(selectedId);
      showFlash('success', `Successfully initiated stop for instance ${selectedInstance.instanceId}`);
      fetchInstances(true);
    } catch (err) {
      showFlash('error', `Failed to stop instance: ${err.response?.data?.error || err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleStart = async () => {
    if (!selectedInstance) return;
    setActionLoading(true);
    setActionsOpen(false);
    setStateDropdownOpen(false);
    try {
      await startInstance(selectedId);
      showFlash('success', `Successfully initiated start for instance ${selectedInstance.instanceId}`);
      fetchInstances(true);
    } catch (err) {
      showFlash('error', `Failed to start instance: ${err.response?.data?.error || err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleTerminate = async () => {
    if (!selectedInstance) return;
    setActionLoading(true);
    setShowTerminateModal(false);
    setActionsOpen(false);
    try {
      await terminateInstance(selectedId);
      showFlash('success', `Successfully initiated termination for instance ${selectedInstance.instanceId}`);
      setSelectedId(null);
      fetchInstances(true);
    } catch (err) {
      showFlash('error', `Failed to terminate instance: ${err.response?.data?.error || err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDownloadKey = () => {
    if (!selectedInstance) return;
    setActionsOpen(false);
    window.open(getKeyDownloadUrl(selectedId), '_blank');
  };

  /** Format date for table display */
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  /** Copy SSH command to clipboard */
  const copySshCommand = () => {
    if (!selectedInstance?.ipAddress) return;
    const cmd = `ssh -i "${selectedInstance.keyPairName || selectedInstance.name + '-key'}.pem" vagrant@${selectedInstance.ipAddress}`;
    navigator.clipboard.writeText(cmd);
    showFlash('success', 'SSH command copied to clipboard');
  };

  // ---- Render ----

  return (
    <div className="max-w-[1600px]">
      {/* ======== Page Header ======== */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-aws-2xl font-bold text-aws-text">
            Instances{' '}
            <span className="text-aws-text-secondary font-normal text-aws-lg">
              ({filteredInstances.length})
            </span>
          </h1>
        </div>
        <AwsButton variant="primary" onClick={() => navigate('/launch')}>
          Launch instances
        </AwsButton>
      </div>

      {/* ======== Action Bar ======== */}
      <div className="bg-white border border-aws-border rounded-t-sm">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-aws-border flex-wrap">
          {/* Instance state dropdown */}
          <div className="relative" ref={stateRef}>
            <AwsButton
              variant="secondary"
              onClick={() => { setStateDropdownOpen(!stateDropdownOpen); setActionsOpen(false); }}
              disabled={!selectedInstance || actionLoading}
            >
              Instance state
              <svg className="w-3 h-3 ml-1.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </AwsButton>

            {stateDropdownOpen && selectedInstance && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-aws-border rounded shadow-lg z-20">
                <button
                  onClick={handleStart}
                  disabled={selectedInstance.state !== 'stopped'}
                  className="w-full text-left px-4 py-2 text-aws-sm hover:bg-aws-row-hover disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                >
                  <svg className="w-3.5 h-3.5 text-aws-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Start instance
                </button>
                <button
                  onClick={handleStop}
                  disabled={selectedInstance.state !== 'running'}
                  className="w-full text-left px-4 py-2 text-aws-sm hover:bg-aws-row-hover disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                >
                  <svg className="w-3.5 h-3.5 text-aws-red" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                  </svg>
                  Stop instance
                </button>
                <div className="border-t border-aws-border" />
                <button
                  onClick={() => { setStateDropdownOpen(false); setShowTerminateModal(true); }}
                  disabled={selectedInstance.state === 'terminated'}
                  className="w-full text-left px-4 py-2 text-aws-sm text-aws-red hover:bg-aws-red-bg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Terminate instance
                </button>
              </div>
            )}
          </div>

          {/* Actions dropdown */}
          <div className="relative" ref={actionsRef}>
            <AwsButton
              variant="secondary"
              onClick={() => { setActionsOpen(!actionsOpen); setStateDropdownOpen(false); }}
              disabled={!selectedInstance || actionLoading}
            >
              Actions
              <svg className="w-3 h-3 ml-1.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </AwsButton>

            {actionsOpen && selectedInstance && (
              <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-aws-border rounded shadow-lg z-20">
                <button
                  onClick={() => { setActionsOpen(false); setShowConnectModal(true); }}
                  disabled={selectedInstance.state !== 'running'}
                  className="w-full text-left px-4 py-2 text-aws-sm hover:bg-aws-row-hover disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Connect
                </button>
                <div className="border-t border-aws-border" />
                <button
                  onClick={handleDownloadKey}
                  className="w-full text-left px-4 py-2 text-aws-sm hover:bg-aws-row-hover cursor-pointer"
                >
                  Download key pair
                </button>
              </div>
            )}
          </div>

          {/* Refresh button */}
          <button
            onClick={handleRefresh}
            className="p-1.5 text-aws-text-secondary hover:text-aws-text hover:bg-gray-100 rounded transition-colors cursor-pointer"
            title="Refresh instances"
          >
            <svg
              className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>

          {/* Auto-refresh indicator */}
          {refreshing && (
            <span className="text-[11px] text-aws-text-label">Refreshing...</span>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Filter input */}
          <div className="relative">
            <svg
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-aws-text-label"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter instances"
              className="pl-8 pr-3 py-1.5 border border-aws-border rounded-sm text-aws-sm text-aws-text placeholder-aws-text-label focus:outline-none focus:ring-1 focus:ring-aws-blue focus:border-aws-blue w-56"
            />
          </div>
        </div>

        {/* ======== Data Table ======== */}
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Table header */}
            <thead>
              <tr className="bg-aws-gray-bg border-b border-aws-border">
                <th className="w-10 px-4 py-2.5">
                  {/* Header checkbox (decorative) */}
                  <input
                    type="checkbox"
                    className="rounded border-aws-border-dark"
                    checked={false}
                    readOnly
                  />
                </th>
                {['Name', 'Instance ID', 'Instance state', 'Instance type', 'Public IPv4', 'Key pair', 'Launch time'].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-2.5 text-left text-aws-sm font-semibold text-aws-text-secondary whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table body */}
            <tbody>
              {loading && instances.length === 0 ? (
                /* Loading skeleton */
                <tr>
                  <td colSpan={8} className="text-center py-12">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-6 h-6 text-aws-text-label animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span className="text-aws-sm text-aws-text-label">Loading instances...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredInstances.length === 0 ? (
                /* Empty state */
                <tr>
                  <td colSpan={8} className="text-center py-16">
                    <div className="flex flex-col items-center gap-3">
                      {/* Server icon */}
                      <svg className="w-12 h-12 text-aws-border-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                      </svg>
                      <p className="text-aws-base text-aws-text-secondary font-medium">No instances</p>
                      <p className="text-aws-sm text-aws-text-label">
                        {filterText ? 'No instances match your filter criteria.' : 'You have no instances in this region.'}
                      </p>
                      {!filterText && (
                        <AwsButton variant="primary" onClick={() => navigate('/launch')} className="mt-2">
                          Launch instances
                        </AwsButton>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                /* Instance rows */
                filteredInstances.map((inst) => {
                  const isSelected = selectedId === inst.instanceId;
                  return (
                    <tr
                      key={inst.instanceId}
                      onClick={() => setSelectedId(isSelected ? null : inst.instanceId)}
                      className={`
                        border-b border-aws-border cursor-pointer transition-colors
                        ${isSelected ? 'bg-aws-row-selected' : 'hover:bg-aws-row-hover'}
                      `}
                    >
                      {/* Selection checkbox */}
                      <td className="w-10 px-4 py-2.5">
                        <input
                          type="radio"
                          checked={isSelected}
                          onChange={() => setSelectedId(inst.instanceId)}
                          className="text-aws-blue"
                        />
                      </td>

                      {/* Name */}
                      <td className="px-4 py-2.5 text-aws-sm text-aws-text font-medium whitespace-nowrap">
                        {inst.name || '-'}
                      </td>

                      {/* Instance ID */}
                      <td className="px-4 py-2.5 text-aws-sm whitespace-nowrap">
                        <span className="text-aws-blue hover:underline cursor-pointer">
                          {inst.instanceId}
                        </span>
                      </td>

                      {/* Instance state */}
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <StatusBadge status={inst.state} />
                      </td>

                      {/* Instance type */}
                      <td className="px-4 py-2.5 text-aws-sm text-aws-text whitespace-nowrap">
                        {inst.instanceType}
                      </td>

                      {/* Public IPv4 */}
                      <td className="px-4 py-2.5 text-aws-sm text-aws-text whitespace-nowrap">
                        {inst.ipAddress || '-'}
                      </td>

                      {/* Key pair */}
                      <td className="px-4 py-2.5 text-aws-sm text-aws-text whitespace-nowrap">
                        {inst.keyPairName || `${inst.name}-key`}
                      </td>

                      {/* Launch time */}
                      <td className="px-4 py-2.5 text-aws-sm text-aws-text whitespace-nowrap">
                        {formatDate(inst.launchTime || inst.createdAt)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ======== Pagination Footer ======== */}
        {filteredInstances.length > 0 && (
          <div className="flex items-center justify-between px-4 py-2 border-t border-aws-border text-aws-sm text-aws-text-secondary bg-aws-gray-bg">
            <span>
              Showing {filteredInstances.length} instance{filteredInstances.length !== 1 ? 's' : ''}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px]">
                Auto-refresh: 8s
              </span>
              {refreshing && (
                <svg className="w-3 h-3 animate-spin text-aws-blue" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
            </div>
          </div>
        )}

        {/* ======== Bottom Detail Panel ======== */}
        {selectedInstance && (
          <InstanceDetail
            instance={selectedInstance}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>

      {/* ======== Terminate Confirmation Modal ======== */}
      {showTerminateModal && selectedInstance && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-aws-border">
              <h3 className="text-aws-lg font-bold text-aws-text">Terminate instance</h3>
              <button
                onClick={() => setShowTerminateModal(false)}
                className="text-aws-text-secondary hover:text-aws-text cursor-pointer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Modal body */}
            <div className="px-6 py-4">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-aws-red flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="text-aws-base text-aws-text">
                    Are you sure you want to terminate instance{' '}
                    <span className="font-semibold">{selectedInstance.instanceId}</span>
                    {selectedInstance.name && (
                      <span> ({selectedInstance.name})</span>
                    )}
                    ?
                  </p>
                  <p className="text-aws-sm text-aws-text-secondary mt-2">
                    This action cannot be undone. The instance and all associated data will be permanently deleted.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-aws-border bg-aws-gray-bg rounded-b-lg">
              <AwsButton variant="secondary" onClick={() => setShowTerminateModal(false)}>
                Cancel
              </AwsButton>
              <AwsButton variant="danger" onClick={handleTerminate} disabled={actionLoading}>
                {actionLoading ? 'Terminating...' : 'Terminate'}
              </AwsButton>
            </div>
          </div>
        </div>
      )}

      {/* ======== Connect (SSH) Modal ======== */}
      {showConnectModal && selectedInstance && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-aws-border">
              <h3 className="text-aws-lg font-bold text-aws-text">Connect to instance</h3>
              <button
                onClick={() => setShowConnectModal(false)}
                className="text-aws-text-secondary hover:text-aws-text cursor-pointer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Modal body */}
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="block text-aws-sm font-semibold text-aws-text mb-1">
                  SSH Client
                </label>
                <p className="text-aws-sm text-aws-text-secondary">
                  Connect to your instance using its public IP address and the downloaded key pair.
                </p>
              </div>

              {/* SSH command */}
              <div>
                <label className="block text-aws-sm font-medium text-aws-text-label mb-1">
                  Example SSH command:
                </label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-gray-50 border border-aws-border rounded px-3 py-2.5 text-aws-sm font-mono text-aws-text break-all">
                    ssh -i &quot;{selectedInstance.keyPairName || selectedInstance.name + '-key'}.pem&quot; vagrant@{selectedInstance.ipAddress || '<public-ip>'}
                  </code>
                  <button
                    onClick={copySshCommand}
                    className="p-2 text-aws-text-secondary hover:text-aws-blue hover:bg-aws-blue-light rounded transition-colors flex-shrink-0 cursor-pointer"
                    title="Copy"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Notes */}
              <div className="bg-aws-blue-light border border-aws-blue/20 rounded px-3 py-2.5">
                <p className="text-aws-sm text-aws-text">
                  <span className="font-semibold">Note:</span> Make sure to set the correct permissions on your key file:{' '}
                  <code className="bg-white/60 px-1 rounded text-[12px]">chmod 400 &quot;{selectedInstance.keyPairName || selectedInstance.name + '-key'}.pem&quot;</code>
                </p>
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-aws-border bg-aws-gray-bg rounded-b-lg">
              <AwsButton variant="secondary" onClick={() => setShowConnectModal(false)}>
                Close
              </AwsButton>
              <AwsButton
                variant="primary"
                onClick={() => { setShowConnectModal(false); setShowTerminal(true); }}
                disabled={!selectedInstance?.ipAddress}
              >
                Open Terminal
              </AwsButton>
            </div>
          </div>
        </div>
      )}

      {/* ======== In-Browser SSH Terminal ======== */}
      {showTerminal && selectedInstance && (
        <SSHTerminal
          instance={selectedInstance}
          onClose={() => setShowTerminal(false)}
        />
      )}
    </div>
  );
}
