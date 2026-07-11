import { useState } from 'react';
import StatusBadge from './common/StatusBadge';

/**
 * InstanceDetail — Bottom detail panel for a selected instance.
 *
 * Displays tabbed instance information (Details | Networking) in a
 * layout matching the real AWS EC2 console bottom panel.
 *
 * Props:
 *   instance: Object — the selected instance data
 *   onClose: () => void — callback to close the panel
 */
export default function InstanceDetail({ instance, onClose }) {
  const [activeTab, setActiveTab] = useState('details');

  if (!instance) return null;

  /** Format date to readable string */
  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  /** SSH connection command */
  const sshCommand = instance.ipAddress
    ? `ssh -i "${instance.keyPairName || instance.name + '-key'}.pem" vagrant@${instance.ipAddress}`
    : 'N/A (no public IP assigned)';

  /** Copy text to clipboard */
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'networking', label: 'Networking' },
  ];

  return (
    <div className="border-t border-aws-border bg-white">
      {/* ---- Tab header bar ---- */}
      <div className="flex items-center justify-between border-b border-aws-border">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2.5 text-aws-sm font-medium transition-colors cursor-pointer
                ${
                  activeTab === tab.id
                    ? 'text-aws-blue border-b-2 border-aws-blue bg-white'
                    : 'text-aws-text-secondary hover:text-aws-text border-b-2 border-transparent'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="p-2 mr-2 text-aws-text-secondary hover:text-aws-text hover:bg-gray-100 rounded transition-colors cursor-pointer"
          aria-label="Close detail panel"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* ---- Tab content ---- */}
      <div className="p-4 max-h-[300px] overflow-y-auto aws-scrollbar">
        {activeTab === 'details' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            {/* Left column */}
            <DetailRow label="Instance ID" value={instance.instanceId} copyable />
            <DetailRow label="Instance type" value={instance.instanceType} />
            <DetailRow label="AMI / OS" value={instance.ami || instance.os} />
            <DetailRow label="Launch time" value={formatDate(instance.launchTime || instance.createdAt)} />
            <DetailRow label="Instance state">
              <StatusBadge status={instance.state} />
            </DetailRow>
            <DetailRow label="Key pair name" value={instance.keyPairName || `${instance.name}-key`} />

            {/* Additional fields */}
            <DetailRow label="Name" value={instance.name} />
            <DetailRow label="vCPUs" value={instance.vcpus} />
            <DetailRow label="Memory" value={instance.memory} />
          </div>
        )}

        {activeTab === 'networking' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              <DetailRow label="Public IPv4 address" value={instance.ipAddress || 'N/A'} copyable={!!instance.ipAddress} />
              <DetailRow label="Network" value="Public (Bridged)" />
            </div>

            {/* SSH connection command */}
            <div className="mt-4">
              <label className="block text-aws-sm font-medium text-aws-text-label mb-1.5">
                SSH connection command
              </label>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-gray-50 border border-aws-border rounded px-3 py-2 text-aws-sm font-mono text-aws-text break-all">
                  {sshCommand}
                </code>
                {instance.ipAddress && (
                  <button
                    onClick={() => copyToClipboard(sshCommand)}
                    className="p-2 text-aws-text-secondary hover:text-aws-blue hover:bg-aws-blue-light rounded transition-colors flex-shrink-0 cursor-pointer"
                    title="Copy to clipboard"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * DetailRow — A single key-value row in the detail panel.
 * Props:
 *   label: string
 *   value: string (optional if children provided)
 *   children: React node (alternative to value)
 *   copyable: boolean — show copy button
 */
function DetailRow({ label, value, children, copyable = false }) {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <dt className="text-aws-sm text-aws-text-label font-medium">{label}</dt>
      <dd className="mt-0.5 text-aws-sm text-aws-text flex items-center gap-1.5">
        {children || value || '-'}
        {copyable && value && (
          <button
            onClick={() => copyToClipboard(value)}
            className="text-aws-text-label hover:text-aws-blue transition-colors cursor-pointer"
            title="Copy"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          </button>
        )}
      </dd>
    </div>
  );
}
