/**
 * InstanceTypesPage — Reference table of available instance types.
 * Matches the AWS EC2 Instance Types page style.
 */
export default function InstanceTypesPage() {
  const instanceTypes = [
    { type: 'micro.small', vcpus: 1, memory: '1 GiB', network: 'Low', storage: 'EBS Only', price: 'Free Tier' },
    { type: 'micro.medium', vcpus: 1, memory: '2 GiB', network: 'Low to Moderate', storage: 'EBS Only', price: 'Free Tier' },
    { type: 'small.medium', vcpus: 2, memory: '2 GiB', network: 'Moderate', storage: 'EBS Only', price: 'Free Tier' },
    { type: 'small.large', vcpus: 2, memory: '4 GiB', network: 'Moderate', storage: 'EBS Only', price: 'Free Tier' },
    { type: 'medium.large', vcpus: 4, memory: '4 GiB', network: 'High', storage: 'EBS Only', price: 'Free Tier' },
  ];

  return (
    <div className="max-w-[1400px]">
      <div className="mb-4">
        <h1 className="text-aws-2xl font-bold text-aws-text">Instance Types</h1>
        <p className="text-aws-sm text-aws-text-secondary mt-1">
          Instance types determine the hardware of the host computer used for your instance.
        </p>
      </div>

      {/* Info banner */}
      <div className="bg-aws-blue-light border border-aws-blue/20 rounded px-4 py-3 mb-4">
        <div className="flex items-start gap-2">
          <svg className="w-4 h-4 text-aws-blue flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <p className="text-aws-sm text-aws-text">
            All instance types are backed by VirtualBox virtual machines running on the host system.
            Resources are allocated from the host&apos;s available CPU and RAM.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-aws-border rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-aws-border bg-aws-gray-bg">
          <span className="text-aws-sm font-semibold text-aws-text">
            Available instance types ({instanceTypes.length})
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-aws-gray-bg border-b border-aws-border">
                {['Instance type', 'vCPUs', 'Memory', 'Network performance', 'Storage', 'Pricing'].map((col) => (
                  <th key={col} className="px-4 py-2.5 text-left text-aws-sm font-semibold text-aws-text-secondary whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {instanceTypes.map((it) => (
                <tr key={it.type} className="border-b border-aws-border last:border-b-0 hover:bg-aws-row-hover transition-colors">
                  <td className="px-4 py-3 text-aws-sm font-medium text-aws-blue">{it.type}</td>
                  <td className="px-4 py-3 text-aws-sm text-aws-text">{it.vcpus}</td>
                  <td className="px-4 py-3 text-aws-sm text-aws-text">{it.memory}</td>
                  <td className="px-4 py-3 text-aws-sm text-aws-text">{it.network}</td>
                  <td className="px-4 py-3 text-aws-sm text-aws-text">{it.storage}</td>
                  <td className="px-4 py-3 text-aws-sm">
                    <span className="inline-flex items-center px-2 py-0.5 bg-aws-green-bg text-aws-green text-[11px] font-semibold rounded">
                      {it.price}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
