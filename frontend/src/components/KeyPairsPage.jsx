import { useState, useEffect, useCallback } from 'react';
import { getInstances, getKeyDownloadUrl } from '../services/api';
import { useFlash } from '../context/FlashMessageContext';

/**
 * KeyPairsPage — Lists all key pairs generated for the current user's instances.
 * Shows key pair name, type, instance association, and download button.
 */
export default function KeyPairsPage() {
  const { showFlash } = useFlash();
  const [keyPairs, setKeyPairs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchKeyPairs = useCallback(async () => {
    try {
      const res = await getInstances();
      const instances = res.data.instances || [];
      // Extract key pairs from instances (deduplicate by instanceId)
      const pairs = instances.map((inst) => ({
        id: inst.instanceId,
        name: inst.keyPairName || `${inst.name}-key`,
        type: 'RSA',
        format: 'PEM',
        instanceId: inst.instanceId,
        instanceName: inst.name,
        state: inst.state,
        createdAt: inst.launchTime || inst.createdAt,
      }));
      setKeyPairs(pairs);
    } catch {
      showFlash('error', 'Failed to load key pairs.');
    } finally {
      setLoading(false);
    }
  }, [showFlash]);

  useEffect(() => {
    fetchKeyPairs();
  }, [fetchKeyPairs]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="max-w-[1400px]">
      <div className="mb-4">
        <h1 className="text-aws-2xl font-bold text-aws-text">Key Pairs</h1>
        <p className="text-aws-sm text-aws-text-secondary mt-1">
          A key pair consists of a public key and a private key. You use the private key to securely connect to your instance.
        </p>
      </div>

      {/* Info banner */}
      <div className="bg-aws-blue-light border border-aws-blue/20 rounded px-4 py-3 mb-4">
        <div className="flex items-start gap-2">
          <svg className="w-4 h-4 text-aws-blue flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <p className="text-aws-sm text-aws-text">
            Key pairs are automatically generated when you launch an instance.
            Download the private key (.pem) from here or from the instance Actions menu.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-aws-border rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-aws-border bg-aws-gray-bg">
          <span className="text-aws-sm font-semibold text-aws-text">
            Key pairs ({keyPairs.length})
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-aws-gray-bg border-b border-aws-border">
                {['Key pair name', 'Type', 'Format', 'Associated instance', 'Created', 'Actions'].map((col) => (
                  <th key={col} className="px-4 py-2.5 text-left text-aws-sm font-semibold text-aws-text-secondary whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-8">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-5 h-5 text-aws-text-label animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span className="text-aws-sm text-aws-text-label">Loading key pairs...</span>
                    </div>
                  </td>
                </tr>
              ) : keyPairs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <svg className="w-10 h-10 text-aws-border-dark mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                    <p className="text-aws-sm text-aws-text-secondary">No key pairs yet. Launch an instance to generate one.</p>
                  </td>
                </tr>
              ) : (
                keyPairs.map((kp) => (
                  <tr key={kp.id} className="border-b border-aws-border last:border-b-0 hover:bg-aws-row-hover transition-colors">
                    <td className="px-4 py-2.5 text-aws-sm font-medium text-aws-text">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-aws-text-label" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                        {kp.name}
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-aws-sm text-aws-text">
                      <span className="px-2 py-0.5 bg-aws-gray-bg border border-aws-border rounded text-[11px] font-semibold">{kp.type}</span>
                    </td>
                    <td className="px-4 py-2.5 text-aws-sm text-aws-text">
                      <span className="px-2 py-0.5 bg-aws-gray-bg border border-aws-border rounded text-[11px] font-semibold">{kp.format}</span>
                    </td>
                    <td className="px-4 py-2.5 text-aws-sm">
                      <span className="text-aws-blue">{kp.instanceId}</span>
                      <span className="text-aws-text-label ml-1">({kp.instanceName})</span>
                    </td>
                    <td className="px-4 py-2.5 text-aws-sm text-aws-text whitespace-nowrap">{formatDate(kp.createdAt)}</td>
                    <td className="px-4 py-2.5">
                      {kp.state !== 'terminated' ? (
                        <a
                          href={getKeyDownloadUrl(kp.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 text-aws-sm text-aws-blue border border-aws-blue rounded-[4px] hover:bg-aws-blue-light transition-colors font-medium"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                          Download .pem
                        </a>
                      ) : (
                        <span className="text-aws-sm text-aws-text-label">Terminated</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
