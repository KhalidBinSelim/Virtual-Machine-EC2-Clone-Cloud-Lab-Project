/**
 * AMIsPage — Reference catalog of available machine images.
 * Matches the AWS AMI catalog page style.
 */
export default function AMIsPage() {
  const amis = [
    {
      id: 'ami-ubuntu-2004',
      name: 'Ubuntu Server 20.04 LTS',
      os: 'Ubuntu',
      description: 'Focal Fossa — 64-bit (x86)',
      box: 'bento/ubuntu-20.04',
      arch: 'x86_64',
      owner: 'Bento',
      color: 'bg-orange-500',
    },
    {
      id: 'ami-ubuntu-2204',
      name: 'Ubuntu Server 22.04 LTS',
      os: 'Ubuntu',
      description: 'Jammy Jellyfish — 64-bit (x86)',
      box: 'bento/ubuntu-22.04',
      arch: 'x86_64',
      owner: 'Bento',
      color: 'bg-orange-600',
    },
    {
      id: 'ami-centos-9',
      name: 'CentOS 9 Stream',
      os: 'CentOS',
      description: 'Latest CentOS Stream — 64-bit (x86)',
      box: 'generic/centos9s',
      arch: 'x86_64',
      owner: 'Generic',
      color: 'bg-purple-600',
    },
    {
      id: 'ami-amazon-2023',
      name: 'Amazon Linux 2023',
      os: 'Amazon Linux',
      description: 'AL2023 — 64-bit (x86)',
      box: 'bento/amazonlinux-2023',
      arch: 'x86_64',
      owner: 'Bento',
      color: 'bg-yellow-600',
    },
  ];

  return (
    <div className="max-w-[1400px]">
      <div className="mb-4">
        <h1 className="text-aws-2xl font-bold text-aws-text">AMI Catalog</h1>
        <p className="text-aws-sm text-aws-text-secondary mt-1">
          An Amazon Machine Image (AMI) provides the information required to launch an instance.
        </p>
      </div>

      {/* AMI cards */}
      <div className="bg-white border border-aws-border rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-aws-border bg-aws-gray-bg">
          <span className="text-aws-sm font-semibold text-aws-text">
            Quick Start AMIs ({amis.length})
          </span>
        </div>

        <div className="divide-y divide-aws-border">
          {amis.map((ami) => (
            <div key={ami.id} className="px-5 py-4 hover:bg-aws-row-hover transition-colors">
              <div className="flex items-start gap-4">
                {/* OS icon */}
                <div className={`w-10 h-10 rounded-lg ${ami.color} text-white flex items-center justify-center text-lg font-bold flex-shrink-0`}>
                  {ami.os[0]}
                </div>

                {/* AMI info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-aws-base font-semibold text-aws-text">{ami.name}</span>
                    <span className="inline-flex items-center px-2 py-0.5 bg-aws-green-bg text-aws-green text-[11px] font-semibold rounded">
                      Free tier eligible
                    </span>
                  </div>
                  <p className="text-aws-sm text-aws-text-secondary mt-0.5">{ami.description}</p>
                  <div className="flex gap-4 mt-2 text-[11px] text-aws-text-label">
                    <span>AMI ID: <span className="text-aws-text">{ami.id}</span></span>
                    <span>Box: <span className="text-aws-text font-mono">{ami.box}</span></span>
                    <span>Architecture: <span className="text-aws-text">{ami.arch}</span></span>
                    <span>Owner: <span className="text-aws-text">{ami.owner}</span></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
