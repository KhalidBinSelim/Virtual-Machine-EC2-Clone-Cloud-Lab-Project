/**
 * SecurityGroupsPage — Shows default security group rules.
 * Informational page matching the AWS Security Groups console.
 */
export default function SecurityGroupsPage() {
  const inboundRules = [
    { type: 'SSH', protocol: 'TCP', port: '22', source: '0.0.0.0/0', description: 'Allow SSH access' },
    { type: 'All ICMP', protocol: 'ICMP', port: 'All', source: '0.0.0.0/0', description: 'Allow ping' },
  ];

  const outboundRules = [
    { type: 'All traffic', protocol: 'All', port: 'All', destination: '0.0.0.0/0', description: 'Allow all outbound' },
  ];

  return (
    <div className="max-w-[1400px]">
      <div className="mb-4">
        <h1 className="text-aws-2xl font-bold text-aws-text">Security Groups</h1>
        <p className="text-aws-sm text-aws-text-secondary mt-1">
          A security group acts as a virtual firewall for your instances to control inbound and outbound traffic.
        </p>
      </div>

      {/* Security Group card */}
      <div className="bg-white border border-aws-border rounded-sm overflow-hidden mb-6">
        <div className="px-4 py-3 border-b border-aws-border bg-aws-gray-bg flex items-center justify-between">
          <span className="text-aws-sm font-semibold text-aws-text">Security Groups (1)</span>
        </div>

        {/* SG row */}
        <div className="px-5 py-4 border-b border-aws-border bg-aws-row-selected">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <p className="text-[11px] text-aws-text-label font-medium uppercase tracking-wider">Security group ID</p>
              <p className="text-aws-sm text-aws-blue mt-0.5">sg-default-001</p>
            </div>
            <div>
              <p className="text-[11px] text-aws-text-label font-medium uppercase tracking-wider">Name</p>
              <p className="text-aws-sm text-aws-text mt-0.5">default</p>
            </div>
            <div>
              <p className="text-[11px] text-aws-text-label font-medium uppercase tracking-wider">VPC</p>
              <p className="text-aws-sm text-aws-text mt-0.5">Bridged Network</p>
            </div>
            <div>
              <p className="text-[11px] text-aws-text-label font-medium uppercase tracking-wider">Description</p>
              <p className="text-aws-sm text-aws-text mt-0.5">Default security group for all instances</p>
            </div>
          </div>
        </div>
      </div>

      {/* Inbound Rules */}
      <div className="bg-white border border-aws-border rounded-sm overflow-hidden mb-6">
        <div className="px-4 py-3 border-b border-aws-border bg-aws-gray-bg">
          <span className="text-aws-sm font-semibold text-aws-text">Inbound rules ({inboundRules.length})</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-aws-gray-bg border-b border-aws-border">
                {['Type', 'Protocol', 'Port range', 'Source', 'Description'].map((col) => (
                  <th key={col} className="px-4 py-2.5 text-left text-aws-sm font-semibold text-aws-text-secondary">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inboundRules.map((rule, i) => (
                <tr key={i} className="border-b border-aws-border last:border-b-0 hover:bg-aws-row-hover">
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text">{rule.type}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text">{rule.protocol}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text">{rule.port}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text font-mono">{rule.source}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text-secondary">{rule.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Outbound Rules */}
      <div className="bg-white border border-aws-border rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-aws-border bg-aws-gray-bg">
          <span className="text-aws-sm font-semibold text-aws-text">Outbound rules ({outboundRules.length})</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-aws-gray-bg border-b border-aws-border">
                {['Type', 'Protocol', 'Port range', 'Destination', 'Description'].map((col) => (
                  <th key={col} className="px-4 py-2.5 text-left text-aws-sm font-semibold text-aws-text-secondary">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {outboundRules.map((rule, i) => (
                <tr key={i} className="border-b border-aws-border last:border-b-0 hover:bg-aws-row-hover">
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text">{rule.type}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text">{rule.protocol}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text">{rule.port}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text font-mono">{rule.destination}</td>
                  <td className="px-4 py-2.5 text-aws-sm text-aws-text-secondary">{rule.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
