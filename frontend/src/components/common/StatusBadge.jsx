/**
 * StatusBadge — Displays an EC2-style instance state indicator.
 * Shows a colored dot + text label matching the instance state.
 *
 * Props:
 *   status: string — one of 'running', 'pending', 'stopping', 'stopped',
 *                     'shutting-down', 'terminated'
 */
export default function StatusBadge({ status }) {
  /** Map each status to its dot color, text color, label, and optional animation */
  const config = {
    running: {
      dotColor: 'bg-aws-green',
      textColor: 'text-aws-green',
      label: 'Running',
    },
    pending: {
      dotColor: 'bg-aws-yellow',
      textColor: 'text-yellow-700',
      label: 'Pending',
      pulse: true,
    },
    stopping: {
      dotColor: 'bg-aws-orange-hover',
      textColor: 'text-aws-orange-hover',
      label: 'Stopping',
      pulse: true,
    },
    stopped: {
      dotColor: 'bg-aws-red',
      textColor: 'text-aws-red',
      label: 'Stopped',
    },
    'shutting-down': {
      dotColor: 'bg-gray-400',
      textColor: 'text-gray-500',
      label: 'Shutting down',
      pulse: true,
    },
    terminated: {
      dotColor: 'bg-gray-400',
      textColor: 'text-gray-500',
      label: 'Terminated',
    },
  };

  // Default fallback for unknown states
  const { dotColor, textColor, label, pulse } = config[status] || {
    dotColor: 'bg-gray-400',
    textColor: 'text-gray-500',
    label: status || 'Unknown',
  };

  return (
    <span className="inline-flex items-center gap-1.5">
      {/* Status dot indicator */}
      <span
        className={`inline-block w-2 h-2 rounded-full ${dotColor} ${
          pulse ? 'animate-pulse' : ''
        }`}
      />
      {/* Status text label */}
      <span className={`text-aws-sm font-medium ${textColor}`}>{label}</span>
    </span>
  );
}
