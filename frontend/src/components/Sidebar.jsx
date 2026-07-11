import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Sidebar — AWS-style left navigation panel.
 *
 * Fixed left sidebar (w-[240px]) with grouped navigation sections matching
 * the EC2 console: Instances, Images, Network & Security.
 *
 * Props:
 *   isOpen: boolean — whether sidebar is visible (mobile)
 *   onClose: () => void — close sidebar on mobile
 */

/** Navigation structure matching the real AWS EC2 sidebar */
const NAV_SECTIONS = [
  {
    label: 'INSTANCES',
    items: [
      { label: 'Instances', path: '/' },
      { label: 'Instance Types', path: '/instance-types' },
    ],
  },
  {
    label: 'IMAGES',
    items: [
      { label: 'AMIs', path: '/amis' },
    ],
  },
  {
    label: 'NETWORK & SECURITY',
    items: [
      { label: 'Security Groups', path: '/security-groups' },
      { label: 'Key Pairs', path: '/key-pairs' },
    ],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * Handle navigation item click.
   * Navigate to the path and close sidebar on mobile.
   */
  const handleNavClick = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  return (
    <>
      {/* ---- Mobile overlay backdrop ---- */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* ---- Sidebar panel ---- */}
      <aside
        className={`
          fixed top-[50px] left-0 bottom-0 w-[240px] bg-white border-r border-aws-border
          z-40 overflow-y-auto aws-scrollbar transition-transform duration-200
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Dashboard heading */}
        <div
          className="px-4 py-3 border-b border-aws-border cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => handleNavClick('/')}
        >
          <h2 className="text-aws-lg font-bold text-aws-text">EC2 Dashboard</h2>
        </div>

        {/* Navigation sections */}
        <nav className="py-2">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label} className="mb-1">
              {/* Section category header */}
              <div className="px-4 py-2 text-[11px] font-semibold text-aws-text-label tracking-wider uppercase">
                {section.label}
              </div>

              {/* Section items */}
              {section.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`
                      w-full text-left px-4 py-2 text-aws-sm transition-colors cursor-pointer
                      ${
                        isActive
                          ? 'text-aws-blue font-semibold bg-aws-blue-light border-l-[3px] border-aws-blue pl-[13px]'
                          : 'text-aws-text hover:bg-gray-50 border-l-[3px] border-transparent pl-[13px]'
                      }
                    `}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom info box (like AWS feedback section) */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-aws-border p-3 bg-aws-gray-bg">
          <p className="text-[11px] text-aws-text-label">
            Mini EC2 Cloud Console
          </p>
          <p className="text-[10px] text-aws-text-label mt-0.5">
            Cloud Computing Project
          </p>
        </div>
      </aside>
    </>
  );
}
