

import React, { useState, useEffect, useRef } from 'react';

// Define the structure of a waitlist user
interface WaitlistUser {
  fullName: string;
  email: string;
  phone: string;
  role: string | null;
  expectations: string;
  joined: string;
}

const ParticleBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];
        const particleCount = 100;

        class Particle {
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;

            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.size > 0.2) this.size -= 0.01;

                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                if(ctx){
                    ctx.fillStyle = 'rgba(167, 139, 250, 0.5)'; // Lavender
                    ctx.strokeStyle = 'rgba(129, 140, 248, 0.2)'; // Indigo
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        }

        const init = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        const handleParticles = () => {
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 100) {
                        if(ctx){
                           ctx.beginPath();
                           ctx.strokeStyle = `rgba(167, 139, 250, ${1 - distance / 100})`; // Lavender
                           ctx.lineWidth = 0.2;
                           ctx.moveTo(particles[i].x, particles[i].y);
                           ctx.lineTo(particles[j].x, particles[j].y);
                           ctx.stroke();
                           ctx.closePath();
                        }
                    }
                }
            }
        };
        
        const animate = () => {
            if(ctx){
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                handleParticles();
                animationFrameId = requestAnimationFrame(animate);
            }
        };
        
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: -1, background: '#081421' }} />;
};

const AdminLoginPage: React.FC<{ setPage: (page: string) => void }> = ({ setPage }) => {
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPage('adminDashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm relative z-10">
        <div className="text-center mb-8">
           <div className="inline-flex items-center justify-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-white"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg>
            </div>
            <div className="flex flex-col leading-tight text-left">
              <span className="text-xl uppercase font-semibold text-slate-100 tracking-[0.19em]">
                LAZERMOUTH
              </span>
              <span className="text-base font-medium tracking-[0.24em] uppercase text-slate-400">
                ADMIN PORTAL
              </span>
            </div>
          </div>
        </div>
        <div className="relative bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-[0_0_60px_-15px_rgba(129,140,248,0.4)]">
            <h1 className="text-2xl font-bold text-center text-slate-50 mb-6">Administrator Login</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  defaultValue="admin@lazermouth.tech"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
                  required 
                />
              </div>
              <div>
                <label htmlFor="password"className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  defaultValue="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
                  required 
                />
              </div>
              <button type="submit" className="w-full !mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/50 transition-all hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300">
                Sign In
              </button>
            </form>
        </div>
        <div className="text-center mt-8">
            <button onClick={() => setPage('home')} className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
              &larr; Back to Home
            </button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboardPage: React.FC<{ setPage: (page: string) => void; waitlistUsers: WaitlistUser[] }> = ({ setPage, waitlistUsers }) => {
  const [adminView, setAdminView] = useState('waitlist'); // dashboard, waitlist, signups, settings

  const SidebarIcon: React.FC<{ icon: string; }> = ({ icon }) => {
      const icons: { [key: string]: React.ReactElement } = {
          dashboard: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>,
          waitlist: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
          signups: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" x2="19" y1="8" y2="14"></line><line x1="22" x2="16" y1="11" y2="11"></line></svg>,
          settings: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2.1l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2.1l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>,
      }
      return icons[icon] || null;
  }

  const NavLink: React.FC<{ view: string; label: string; }> = ({ view, label }) => (
    <button
      onClick={() => setAdminView(view)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${adminView === view ? 'bg-slate-700 text-slate-50' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'}`}
    >
        <SidebarIcon icon={view} />
        <span>{label}</span>
    </button>
  );

  const viewTitles: { [key: string]: string } = {
      dashboard: 'Dashboard',
      waitlist: 'Waitlist Registrations',
      signups: 'Signups Overview',
      settings: 'Admin Settings',
  }
  
  const handleDownloadCSV = () => {
    if (waitlistUsers.length === 0) {
        alert("No data to download.");
        return;
    }

    const headers = ["Full Name", "Email", "Phone", "Role", "Expectations", "Date Joined"];
    
    const escapeCSV = (field: string | null | undefined): string => {
        if (field === null || field === undefined) {
            return '""';
        }
        const str = String(field);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
            return `"${str.replace(/"/g, '""')}"`;
        }
        return `"${str}"`;
    };

    const csvContent = [
        headers.join(','),
        ...waitlistUsers.map(user => [
            escapeCSV(user.fullName),
            escapeCSV(user.email),
            escapeCSV(user.phone),
            escapeCSV(user.role),
            escapeCSV(user.expectations),
            escapeCSV(user.joined)
        ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "waitlist_registrations.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
  };


  return (
    <div className="min-h-screen flex text-slate-50 relative z-10">
      <aside className="w-64 flex-shrink-0 bg-slate-800/80 backdrop-blur-sm border-r border-slate-700/50 flex flex-col">
        <div className="h-16 flex items-center justify-start px-4 gap-3 border-b border-slate-700/50">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md shadow-indigo-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-white"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg>
            </div>
            <span className="text-base font-semibold text-slate-100">Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
            <NavLink view="dashboard" label="Dashboard" />
            <NavLink view="waitlist" label="Waitlist" />
            <NavLink view="signups" label="Signups" />
            <NavLink view="settings" label="Settings" />
        </nav>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-16 flex items-center justify-between border-b border-slate-800/80 px-6 bg-slate-900/80 backdrop-blur-sm">
            <h1 className="text-xl font-semibold text-slate-200">{viewTitles[adminView]}</h1>
            <button onClick={() => setPage('home')} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:border-slate-500 hover:text-slate-50 transition-colors">
                Logout
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </button>
        </header>
        <main className="flex-1 p-8">
            {adminView === 'waitlist' && (
              <div className="max-w-7xl mx-auto space-y-8">
                <div className="bg-slate-800/80 backdrop-blur-sm border border-indigo-500/30 rounded-xl p-6 shadow-lg shadow-indigo-500/20 max-w-sm">
                    <h2 className="text-sm text-slate-400 uppercase tracking-wider">Waitlist Registrations</h2>
                    <p className="text-6xl font-bold text-indigo-400 mt-2">{waitlistUsers.length}</p>
                    <p className="text-base text-slate-400 mt-1">users currently on the waitlist</p>
                </div>

                <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100">All Registrations</h3>
                      <p className="text-sm text-slate-400 mt-1">A detailed list of all users who have registered for the waitlist.</p>
                    </div>
                    <button onClick={handleDownloadCSV} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:border-slate-500 hover:text-slate-50 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        Download CSV
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b-2 border-slate-800">
                          <th className="px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Full Name</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Phone</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Role</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Expectations</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date Joined</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {waitlistUsers.length > 0 ? (
                          waitlistUsers.map((user, index) => (
                            <tr key={index} className="hover:bg-slate-800/50">
                              <td className="px-6 py-4 text-sm font-medium text-slate-100 whitespace-nowrap">{user.fullName}</td>
                              <td className="px-6 py-4 text-sm text-slate-300">{user.email}</td>
                              <td className="px-6 py-4 text-sm text-slate-300">{user.phone || 'N/A'}</td>
                              <td className="px-6 py-4 text-sm text-slate-300">{user.role}</td>
                              <td className="px-6 py-4 text-sm text-slate-300 max-w-xs truncate" title={user.expectations}>{user.expectations || 'N/A'}</td>
                              <td className="px-6 py-4 text-sm text-slate-300 whitespace-nowrap">{user.joined}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={6} className="text-center py-8 text-slate-400">
                              No users have registered for the waitlist yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            {adminView === 'dashboard' && <p className="text-slate-400">Dashboard overview coming soon.</p>}
            {adminView === 'signups' && <p className="text-slate-400">Signup data and analytics will be displayed here.</p>}
            {adminView === 'settings' && <p className="text-slate-400">Administrator settings and preferences.</p>}
        </main>
      </div>
    </div>
  );
};

const ThankYouPopup: React.FC<{ onClose: () => void; }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300 ease-in-out" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="relative bg-slate-900/80 border border-indigo-500/50 rounded-2xl p-6 sm:p-8 max-w-sm w-full mx-4 text-center shadow-[0_0_80px_rgba(129,140,248,0.35)]">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-green-400 to-cyan-400 mb-4">
          <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 id="modal-title" className="text-2xl font-semibold text-slate-50 mb-2">Thank You!</h3>
        <p className="text-slate-300 mb-6">You've successfully joined the waitlist. We'll notify you when your cohort is ready.</p>
        <button 
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2.5 text-base font-semibold tracking-tight text-white shadow-lg shadow-indigo-500/40 hover:from-indigo-400 hover:to-purple-500 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
};


const LandingPage: React.FC<{ setPage: (page: string) => void; onAddToWaitlist: (user: Omit<WaitlistUser, 'joined'>) => void; }> = ({ setPage, onAddToWaitlist }) => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('GH');

  const expectationsOptions = [
    'Automate workflows to save time',
    'Future-proof my career with AI skills',
    'Build AI-powered products or services',
    'Scale my business operations with AI',
    'Improve decision-making with data and AI',
    'Transition into a career in the AI industry',
    'Learn prompt engineering for better results',
    'Understand AI strategy for leadership roles',
    'Develop practical AI solutions for my work',
    'Gain fundamental AI literacy and confidence',
  ];

  const countries = [
    { name: 'Ghana', code: 'GH', dial_code: '+233' },
    { name: 'Afghanistan', code: 'AF', dial_code: '+93' },
    { name: 'Albania', code: 'AL', dial_code: '+355' },
    { name: 'Algeria', code: 'DZ', dial_code: '+213' },
    { name: 'Andorra', code: 'AD', dial_code: '+376' },
    { name: 'Angola', code: 'AO', dial_code: '+244' },
    { name: 'Argentina', code: 'AR', dial_code: '+54' },
    { name: 'Armenia', code: 'AM', dial_code: '+374' },
    { name: 'Australia', code: 'AU', dial_code: '+61' },
    { name: 'Austria', code: 'AT', dial_code: '+43' },
    { name: 'Azerbaijan', code: 'AZ', dial_code: '+994' },
    { name: 'Bahamas', code: 'BS', dial_code: '+1-242' },
    { name: 'Bahrain', code: 'BH', dial_code: '+973' },
    { name: 'Bangladesh', code: 'BD', dial_code: '+880' },
    { name: 'Barbados', code: 'BB', dial_code: '+1-246' },
    { name: 'Belarus', code: 'BY', dial_code: '+375' },
    { name: 'Belgium', code: 'BE', dial_code: '+32' },
    { name: 'Belize', code: 'BZ', dial_code: '+501' },
    { name: 'Benin', code: 'BJ', dial_code: '+229' },
    { name: 'Bhutan', code: 'BT', dial_code: '+975' },
    { name: 'Bolivia', code: 'BO', dial_code: '+591' },
    { name: 'Bosnia and Herzegovina', code: 'BA', dial_code: '+387' },
    { name: 'Botswana', code: 'BW', dial_code: '+267' },
    { name: 'Brazil', code: 'BR', dial_code: '+55' },
    { name: 'Brunei Darussalam', code: 'BN', dial_code: '+673' },
    { name: 'Bulgaria', code: 'BG', dial_code: '+359' },
    { name: 'Burkina Faso', code: 'BF', dial_code: '+226' },
    { name: 'Burundi', code: 'BI', dial_code: '+257' },
    { name: 'Cambodia', code: 'KH', dial_code: '+855' },
    { name: 'Cameroon', code: 'CM', dial_code: '+237' },
    { name: 'Canada', code: 'CA', dial_code: '+1' },
    { name: 'Central African Republic', code: 'CF', dial_code: '+236' },
    { name: 'Chad', code: 'TD', dial_code: '+235' },
    { name: 'Chile', code: 'CL', dial_code: '+56' },
    { name: 'China', code: 'CN', dial_code: '+86' },
    { name: 'Colombia', code: 'CO', dial_code: '+57' },
    { name: 'Congo', code: 'CG', dial_code: '+242' },
    { name: 'Costa Rica', code: 'CR', dial_code: '+506' },
    { name: 'Croatia', code: 'HR', dial_code: '+385' },
    { name: 'Cuba', code: 'CU', dial_code: '+53' },
    { name: 'Cyprus', code: 'CY', dial_code: '+357' },
    { name: 'Czech Republic', code: 'CZ', dial_code: '+420' },
    { name: 'Denmark', code: 'DK', dial_code: '+45' },
    { name: 'Djibouti', code: 'DJ', dial_code: '+253' },
    { name: 'Dominica', code: 'DM', dial_code: '+1-767' },
    { name: 'Dominican Republic', code: 'DO', dial_code: '+1-809' },
    { name: 'Ecuador', code: 'EC', dial_code: '+593' },
    { name: 'Egypt', code: 'EG', dial_code: '+20' },
    { name: 'El Salvador', code: 'SV', dial_code: '+503' },
    { name: 'Estonia', code: 'EE', dial_code: '+372' },
    { name: 'Ethiopia', code: 'ET', dial_code: '+251' },
    { name: 'Fiji', code: 'FJ', dial_code: '+679' },
    { name: 'Finland', code: 'FI', dial_code: '+358' },
    { name: 'France', code: 'FR', dial_code: '+33' },
    { name: 'Gabon', code: 'GA', dial_code: '+241' },
    { name: 'Gambia', code: 'GM', dial_code: '+220' },
    { name: 'Georgia', code: 'GE', dial_code: '+995' },
    { name: 'Germany', code: 'DE', dial_code: '+49' },
    { name: 'Greece', code: 'GR', dial_code: '+30' },
    { name: 'Guatemala', code: 'GT', dial_code: '+502' },
    { name: 'Guinea', code: 'GN', dial_code: '+224' },
    { name: 'Haiti', code: 'HT', dial_code: '+509' },
    { name: 'Honduras', code: 'HN', dial_code: '+504' },
    { name: 'Hungary', code: 'HU', dial_code: '+36' },
    { name: 'Iceland', code: 'IS', dial_code: '+354' },
    { name: 'India', code: 'IN', dial_code: '+91' },
    { name: 'Indonesia', code: 'ID', dial_code: '+62' },
    { name: 'Iran', code: 'IR', dial_code: '+98' },
    { name: 'Iraq', code: 'IQ', dial_code: '+964' },
    { name: 'Ireland', code: 'IE', dial_code: '+353' },
    { name: 'Israel', code: 'IL', dial_code: '+972' },
    { name: 'Italy', code: 'IT', dial_code: '+39' },
    { name: 'Jamaica', code: 'JM', dial_code: '+1-876' },
    { name: 'Japan', code: 'JP', dial_code: '+81' },
    { name: 'Jordan', code: 'JO', dial_code: '+962' },
    { name: 'Kazakhstan', code: 'KZ', dial_code: '+7' },
    { name: 'Kenya', code: 'KE', dial_code: '+254' },
    { name: 'Kuwait', code: 'KW', dial_code: '+965' },
    { name: 'Latvia', code: 'LV', dial_code: '+371' },
    { name: 'Lebanon', code: 'LB', dial_code: '+961' },
    { name: 'Liberia', code: 'LR', dial_code: '+231' },
    { name: 'Libya', code: 'LY', dial_code: '+218' },
    { name: 'Lithuania', code: 'LT', dial_code: '+370' },
    { name: 'Luxembourg', code: 'LU', dial_code: '+352' },
    { name: 'Madagascar', code: 'MG', dial_code: '+261' },
    { name: 'Malaysia', code: 'MY', dial_code: '+60' },
    { name: 'Maldives', code: 'MV', dial_code: '+960' },
    { name: 'Mali', code: 'ML', dial_code: '+223' },
    { name: 'Malta', code: 'MT', dial_code: '+356' },
    { name: 'Mauritania', code: 'MR', dial_code: '+222' },
    { name: 'Mauritius', code: 'MU', dial_code: '+230' },
    { name: 'Mexico', code: 'MX', dial_code: '+52' },
    { name: 'Monaco', code: 'MC', dial_code: '+377' },
    { name: 'Mongolia', code: 'MN', dial_code: '+976' },
    { name: 'Montenegro', code: 'ME', dial_code: '+382' },
    { name: 'Morocco', code: 'MA', dial_code: '+212' },
    { name: 'Mozambique', code: 'MZ', dial_code: '+258' },
    { name: 'Myanmar', code: 'MM', dial_code: '+95' },
    { name: 'Namibia', code: 'NA', dial_code: '+264' },
    { name: 'Nepal', code: 'NP', dial_code: '+977' },
    { name: 'Netherlands', code: 'NL', dial_code: '+31' },
    { name: 'New Zealand', code: 'NZ', dial_code: '+64' },
    { name: 'Nicaragua', code: 'NI', dial_code: '+505' },
    { name: 'Niger', code: 'NE', dial_code: '+227' },
    { name: 'Nigeria', code: 'NG', dial_code: '+234' },
    { name: 'North Korea', code: 'KP', dial_code: '+850' },
    { name: 'North Macedonia', code: 'MK', dial_code: '+389' },
    { name: 'Norway', code: 'NO', dial_code: '+47' },
    { name: 'Oman', code: 'OM', dial_code: '+968' },
    { name: 'Pakistan', code: 'PK', dial_code: '+92' },
    { name: 'Panama', code: 'PA', dial_code: '+507' },
    { name: 'Paraguay', code: 'PY', dial_code: '+595' },
    { name: 'Peru', code: 'PE', dial_code: '+51' },
    { name: 'Philippines', code: 'PH', dial_code: '+63' },
    { name: 'Poland', code: 'PL', dial_code: '+48' },
    { name: 'Portugal', code: 'PT', dial_code: '+351' },
    { name: 'Qatar', code: 'QA', dial_code: '+974' },
    { name: 'Romania', code: 'RO', dial_code: '+40' },
    { name: 'Russian Federation', code: 'RU', dial_code: '+7' },
    { name: 'Rwanda', code: 'RW', dial_code: '+250' },
    { name: 'Saudi Arabia', code: 'SA', dial_code: '+966' },
    { name: 'Senegal', code: 'SN', dial_code: '+221' },
    { name: 'Serbia', code: 'RS', dial_code: '+381' },
    { name: 'Singapore', code: 'SG', dial_code: '+65' },
    { name: 'Slovakia', code: 'SK', dial_code: '+421' },
    { name: 'Slovenia', code: 'SI', dial_code: '+386' },
    { name: 'Somalia', code: 'SO', dial_code: '+252' },
    { name: 'South Africa', code: 'ZA', dial_code: '+27' },
    { name: 'South Korea', code: 'KR', dial_code: '+82' },
    { name: 'Spain', code: 'ES', dial_code: '+34' },
    { name: 'Sri Lanka', code: 'LK', dial_code: '+94' },
    { name: 'Sudan', code: 'SD', dial_code: '+249' },
    { name: 'Sweden', code: 'SE', dial_code: '+46' },
    { name: 'Switzerland', code: 'CH', dial_code: '+41' },
    { name: 'Syrian Arab Republic', code: 'SY', dial_code: '+963' },
    { name: 'Taiwan', code: 'TW', dial_code: '+886' },
    { name: 'Tanzania', code: 'TZ', dial_code: '+255' },
    { name: 'Thailand', code: 'TH', dial_code: '+66' },
    { name: 'Togo', code: 'TG', dial_code: '+228' },
    { name: 'Trinidad and Tobago', code: 'TT', dial_code: '+1-868' },
    { name: 'Tunisia', code: 'TN', dial_code: '+216' },
    { name: 'Turkey', code: 'TR', dial_code: '+90' },
    { name: 'Turkmenistan', code: 'TM', dial_code: '+993' },
    { name: 'Uganda', code: 'UG', dial_code: '+256' },
    { name: 'Ukraine', code: 'UA', dial_code: '+380' },
    { name: 'United Arab Emirates', code: 'AE', dial_code: '+971' },
    { name: 'United Kingdom', code: 'GB', dial_code: '+44' },
    { name: 'United States', code: 'US', dial_code: '+1' },
    { name: 'Uruguay', code: 'UY', dial_code: '+598' },
    { name: 'Uzbekistan', code: 'UZ', dial_code: '+998' },
    { name: 'Venezuela', code: 'VE', dial_code: '+58' },
    { name: 'Viet Nam', code: 'VN', dial_code: '+84' },
    { name: 'Yemen', code: 'YE', dial_code: '+967' },
    { name: 'Zambia', code: 'ZM', dial_code: '+260' },
    { name: 'Zimbabwe', code: 'ZW', dial_code: '+263' }
  ].sort((a, b) => {
      if (a.name === 'Ghana') return -1;
      if (b.name === 'Ghana') return 1;
      return a.name.localeCompare(b.name);
  });

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get('cta-fullname') as string;
    const email = formData.get('cta-email') as string;
    const localPhone = formData.get('cta-phone') as string;
    const expectations = formData.get('expectations') as string;

    const selectedDialCode = countries.find(c => c.code === selectedCountry)?.dial_code || '';
    const fullPhoneNumber = localPhone ? `${selectedDialCode} ${localPhone}` : '';

    if (email && fullName && selectedRole) {
      onAddToWaitlist({
        fullName,
        email,
        phone: fullPhoneNumber,
        role: selectedRole,
        expectations,
      });
      setShowPopup(true);
      e.currentTarget.reset();
      setSelectedRole(null);
      setSelectedCountry('GH');
    } else {
      alert('Please provide your full name, email address and select a role to join the waitlist.');
    }
  };
  
  const [year, setYear] = useState(new Date().getFullYear());
  
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="min-h-screen flex flex-col text-slate-50 relative z-10">
      {/* Navbar */}
      <header className="w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="sm:px-6 lg:px-8 flex max-w-6xl mr-auto ml-auto pt-4 pr-4 pb-4 pl-4 items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); setPage('home'); }} className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-white"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg>
            </div>
            <div className="flex flex-col leading-[0.95]">
              <span className="text-base uppercase font-bold text-slate-50 tracking-[0.19em]">
                LAZERMOUTH
              </span>
              <span className="text-sm font-medium tracking-[0.24em] uppercase text-slate-300">
                TECHNOLOGIES
              </span>
              <span className="text-sm font-medium tracking-[0.24em] uppercase text-slate-300">
                UNIVERSITY
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#why-ltu" className="hover:text-slate-50 transition-colors font-medium">
              Why LTU
            </a>
            <a href="#courses" className="hover:text-slate-50 transition-colors font-medium">
              Courses
            </a>
            <a href="#faq" className="hover:text-slate-50 transition-colors font-medium">
              FAQ
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); setPage('adminLogin'); }} className="hover:text-slate-50 transition-colors font-medium">
              Admin
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex items-center rounded-lg border border-slate-700 px-4 py-1.5 text-sm font-medium text-slate-300 hover:border-slate-500 hover:text-slate-50 transition-colors">
              Login (soon)
            </button>
            <a href="#join-waitlist-form" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/50 transition-all hover:from-indigo-400 hover:to-purple-500 hover:shadow-indigo-400/60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300">
              Join Waitlist
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="sm:px-6 lg:px-8 lg:pt-16 lg:pb-10 max-w-6xl mr-auto ml-auto pt-10 pr-4 pb-10 pl-4">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)] gap-10 lg:gap-16 gap-x-10 gap-y-10 items-center">
            {/* Left Column: Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-900/50 border border-indigo-400/50 px-3 py-1.5 text-sm font-medium text-indigo-200 mb-4">
                <i className="lucide lucide-zap h-4 w-4"></i>
                <span className="uppercase tracking-widest">
                  AI NATIVE · 100% DIGITAL · GLOBAL
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight font-semibold text-slate-50">
                Lazermouth Technologies University
              </h1>
              <p className="sm:text-xl text-lg text-slate-100/80 max-w-xl mt-4">A new kind of <span className="font-semibold text-indigo-300">AI-native university</span> built from the ground up for a world where <span className="font-semibold text-slate-100">every professional, career leader, and business owner</span> works side-by-side with intelligent systems. We are <span className="font-semibold text-purple-300">
                100% digital</span>, live, and always-on.</p>
              <p className="mt-3 text-lg sm:text-xl text-slate-100/75 max-w-xl">
                Learn to design, deploy, and leverage artificial intelligence to radically improve
                productivity, decision-making, and creativity in your work and business.
              </p>

              {/* Hero Stats / Badges */}
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-purple-400/70 bg-transparent px-4 py-1.5 text-base font-medium text-purple-200">
                  AI-native curriculum
                </span>
                <span className="rounded-full border border-indigo-400/70 bg-transparent px-4 py-1.5 text-base font-medium text-indigo-200">
                  100% digital campus
                </span>
                <span className="rounded-full border border-fuchsia-400/70 bg-transparent px-4 py-1.5 text-base font-medium text-fuchsia-200">
                  Practical AI for work & business
                </span>
              </div>

              {/* Who We Help */}
              <div id="who" className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 scroll-mt-24">
                <div className="rounded-xl border border-fuchsia-500/40 bg-fuchsia-500/10 px-3.5 py-3">
                  <p className="text-base font-semibold uppercase tracking-[0.18em] text-fuchsia-100 mb-1.5">
                    PROFESSIONALS
                  </p>
                  <p className="text-base text-fuchsia-100/90">
                    Automate workflows, augment research, and turn AI into your everyday copilot at work.
                  </p>
                </div>
                <div className="rounded-xl border border-indigo-400/50 bg-indigo-500/10 px-3.5 py-3">
                  <p className="text-base font-semibold uppercase tracking-[0.18em] text-indigo-100 mb-1.5">
                    CAREER LEADERS
                  </p>
                  <p className="text-base text-indigo-100/90">
                    Future-proof your career with AI strategy, tools, and leadership capabilities.
                  </p>
                </div>
                <div className="rounded-xl border border-purple-400/60 bg-purple-400/10 px-3.5 py-3">
                  <p className="text-base font-semibold uppercase tracking-[0.18em] text-purple-100 mb-1.5">
                    BUSINESS OWNERS
                  </p>
                  <p className="text-base text-purple-100/90">
                    Build AI-powered products, marketing, and operations that scale without extra headcount.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-400/60 bg-amber-400/10 px-3.5 py-3">
                    <p className="text-base font-semibold uppercase tracking-[0.18em] text-amber-100 mb-1.5">
                        NOVICES
                    </p>
                    <p className="text-base text-amber-100/90">
                        Start your AI journey, learn fundamentals, and build confidence from scratch.
                    </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Productivity Studio Section (new design) */}
        <section id="program" className="sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 px-4 scroll-mt-24">
          <div className="relative mt-4">
            <div className="sm:p-6 lg:p-7 bg-slate-950/80 backdrop-blur-xl border-white/10 border rounded-3xl pt-5 pr-5 pb-5 pl-5 relative shadow-[0_0_80px_rgba(129,140,248,0.25)]">
              {/* Top header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600"></div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-50">AI Productivity Studio</h2>
                    <p className="text-sm text-slate-400">Snapshot of your digital campus</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-sm">
                  <span className="h-2 w-2 rounded-full bg-green-400"></span>
                  Online - 100% digital
                </div>
              </div>
              
              <div className="space-y-4">
                {/* AI-Native Campus */}
                <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
                  <h3 className="text-base font-semibold uppercase tracking-wider text-slate-100">AI-Native Campus</h3>
                  <p className="text-slate-300 mt-1">Live AI labs, simulations, and guided prompts that mirror your real-world tasks.</p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img className="h-7 w-7 rounded-full border-2 border-slate-800 object-cover" src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80" alt="Student 1" />
                      <img className="h-7 w-7 rounded-full border-2 border-slate-800 object-cover" src="https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=300&q=80" alt="Student 2" />
                      <img className="h-7 w-7 rounded-full border-2 border-slate-800 object-cover" src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80" alt="Student 3" />
                    </div>
                    <p className="text-sm text-slate-400">0 early learners on the waitlist</p>
                  </div>
                </div>

                {/* Course Category Tabs */}
                <div className="flex flex-wrap gap-2">
                  <button className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors">Prompt Engineering</button>
                  <button className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors">AI Models & Tools</button>
                  <button className="rounded-lg border border-indigo-400/50 bg-indigo-400/10 px-3 py-1.5 text-sm font-medium text-indigo-200">AI Careers & Business</button>
                </div>

                {/* Courses Grid */}
                <div id="courses" className="grid grid-cols-1 sm:grid-cols-2 gap-3 scroll-mt-24">
                  <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold uppercase tracking-wider text-slate-100 pr-2">AI Models & Tools PE</h4>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award text-slate-400 flex-shrink-0"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                    </div>
                    <p className="text-slate-300 text-sm mt-1">Understand modern AI models, tools, and platforms -- and how to pick the right one for the job.</p>
                    <div className="flex justify-between items-center mt-3 text-xs text-slate-400">
                      <span>4 weeks</span>
                      <span>Intro + Labs</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-indigo-400/60 bg-indigo-900/20 p-4">
                     <div className="flex justify-between items-start">
                      <h4 className="font-semibold uppercase tracking-wider text-indigo-200 pr-2">AI Applications & Careers PE</h4>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award text-indigo-300 flex-shrink-0"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                    </div>
                    <p className="text-slate-300 text-sm mt-1">Explore AI career paths and real-world use cases across industries for professionals and leaders.</p>
                    <div className="flex justify-between items-center mt-3 text-xs text-slate-400">
                      <span>Career-focused</span>
                      <span>Peer cohorts</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold uppercase tracking-wider text-slate-100 pr-2">Fundamentals – Modules</h4>
                       <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award text-slate-400 flex-shrink-0"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                    </div>
                    <p className="text-slate-300 text-sm mt-1">Core AI literacy, ethics, and foundations – built as quick, modular sprints for busy people.</p>
                    <div className="flex justify-between items-center mt-3 text-xs text-slate-400">
                      <span>Modular</span>
                      <span>Self-paced</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-purple-400/60 bg-purple-900/20 p-4">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold uppercase tracking-wider text-purple-200 pr-2">Prompt Engineering – Advanced Techniques</h4>
                       <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award text-purple-300 flex-shrink-0"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                    </div>
                    <p className="text-slate-300 text-sm mt-1">Go beyond basic prompts with systems design, chains, agents, and workflow automation.</p>
                    <div className="flex justify-between items-center mt-3 text-xs text-slate-400">
                      <span>Advanced</span>
                      <span>Hands-on builds</span>
                    </div>
                  </div>
                </div>

                {/* Launch Wave Banner */}
                <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-400 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-slate-100">Digital Campus Launch Wave · 2025</p>
                      <p className="text-sm text-slate-400">You're early — join the waitlist for founding member status.</p>
                    </div>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-1.5">
                    <div className="flex items-center gap-2 text-xs text-slate-300">
                      <span>Waitlist capacity</span>
                      <span className="font-semibold text-lime-300">0%</span>
                    </div>
                    <div className="h-1.5 w-24 rounded-full bg-slate-700">
                      <div className="h-full w-[0%] rounded-full bg-lime-400"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Program Pillars */}
        <section id="why-ltu" className="bg-slate-950/80 backdrop-blur-sm border-white/10 border-t scroll-mt-28">
          <div className="sm:px-6 lg:px-8 lg:py-14 max-w-6xl mr-auto ml-auto pt-10 pr-4 pb-10 pl-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl tracking-tight font-semibold text-slate-50">
                  Built for an AI-native generation of learners
                </h2>
                <p className="mt-2 text-lg text-slate-300 max-w-2xl">
                  Lazermouth Technologies University is not retrofitted for AI — it is
                  <span className="font-semibold text-indigo-300"> designed from day one</span> for a fully digital,
                  AI-augmented learning experience to accelerate your work, career, and business.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-base font-medium text-slate-200">
                  <i className="lucide lucide-cloud h-3.5 w-3.5"></i>
                  Cloud-first, device-agnostic
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-base font-medium text-slate-200">
                  <i className="lucide lucide-mouse-pointer-click h-3.5 w-3.5"></i>
                  Live labs, async sprints
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Pillar 1 */}
              <div className="rounded-2xl border border-fuchsia-500/40 bg-slate-900/80 p-5 hover:border-fuchsia-300 hover:bg-slate-900 transition-colors">
                <div className="h-9 w-9 rounded-xl bg-fuchsia-500/20 border border-fuchsia-300/70 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'rgb(245, 208, 254)'}}><path d="M10 2v8l3-3 3 3V2"></path><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"></path></svg>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-slate-50">
                  AI-first Curriculum
                </h3>
                <p className="mt-2 text-base text-slate-300">
                  Every course, module, and assignment is anchored in practical AI usage — not theory-only lectures.
                  You will ship prompts, workflows, and AI-assisted deliverables that plug into your life and work.
                </p>
                <ul className="mt-3 space-y-3 text-base text-fuchsia-100/90">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-fuchsia-300"></span>
                    <span>Live demos of AI tools tailored to your field.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-fuchsia-300"></span>
                    <span>Case studies from professionals and founders.</span>
                  </li>
                </ul>
              </div>

              {/* Pillar 2 */}
              <div className="rounded-2xl border border-indigo-500/40 bg-slate-900/80 p-5 hover:border-indigo-300 hover:bg-slate-900 transition-colors">
                <div className="h-9 w-9 rounded-xl bg-indigo-500/20 border border-indigo-300/70 flex items-center justify-center mb-3">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'rgb(199, 210, 254)', width: '16px', height: '16px'}}><rect width="14" height="8" x="5" y="2" rx="2"></rect><rect width="20" height="8" x="2" y="14" rx="2"></rect><path d="M6 18h2"></path><path d="M12 18h6"></path></svg>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-slate-50">
                  100% Digital Campus
                </h3>
                <p className="mt-2 text-base text-slate-300">
                  Learn from anywhere. Our virtual campus combines live sessions, asynchronous studios, and AI
                  copilots that guide you through every assignment.
                </p>
                <ul className="mt-3 space-y-3 text-base text-indigo-100/90">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-300"></span>
                    <span>Timezone-friendly live workshops.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-300"></span>
                    <span>Digital whiteboards, breakout labs, and recordings.</span>
                  </li>
                </ul>
              </div>

              {/* Pillar 3 */}
              <div className="hover:border-purple-300 hover:bg-slate-900 transition-colors bg-slate-900/80 border-purple-400/60 border rounded-2xl pt-5 pr-5 pb-5 pl-5">
                <div className="h-9 w-9 rounded-xl bg-purple-400/20 border border-purple-300/70 flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'rgb(216, 180, 254)', width: '16px', height: '16px'}}><circle cx="6" cy="19" r="3"></circle><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"></path><circle cx="18" cy="5" r="3"></circle></svg>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-slate-50">
                  Outcome-Driven Learning
                </h3>
                <p className="mt-2 text-base text-slate-300">
                  We focus on measurable improvement: automations launched, hours saved, workflows upgraded,
                  and opportunities created using AI.
                </p>
                <ul className="mt-3 space-y-3 text-base text-purple-100/90">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-300"></span>
                    <span>Portfolio of AI-powered assets for work or business.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-300"></span>
                    <span>Productivity metrics before vs. after the program.</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-300"></span>
                    <span>Receive a unique certificate of completion.</span>
                  </li>
                </ul>
              </div>
              
              {/* Pillar 4 */}
              <div className="rounded-2xl border border-violet-500/40 bg-slate-900/80 p-5 hover:border-violet-300 hover:bg-slate-900 transition-colors">
                  <div className="h-9 w-9 rounded-xl bg-violet-500/20 border border-violet-300/70 flex items-center justify-center mb-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'rgb(196, 181, 253)'}}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-50">
                      The AI Revolution is Now
                  </h3>
                  <p className="mt-2 text-base text-slate-300">
                      AI is not a future concept; it's a present-day reality. Adoption is doubling year-over-year, fundamentally transforming workflows and business models across every industry.
                  </p>
                  <ul className="mt-3 space-y-3 text-base text-violet-100/90">
                      <li className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-300"></span>
                          <span>Generative AI tools reached 100M users in record time.</span>
                      </li>
                      <li className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-300"></span>
                          <span>9 in 10 companies are investing in AI capabilities.</span>
                      </li>
                  </ul>
              </div>

              {/* Pillar 5 */}
              <div className="rounded-2xl border border-cyan-500/40 bg-slate-900/80 p-5 hover:border-cyan-300 hover:bg-slate-900 transition-colors">
                  <div className="h-9 w-9 rounded-xl bg-cyan-500/20 border border-cyan-300/70 flex items-center justify-center mb-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'rgb(103, 232, 249)'}}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-50">
                      A $15 Trillion Economic Shift
                  </h3>
                  <p className="mt-2 text-base text-slate-300">
                      Economic projections point to an unprecedented global shift. AI is forecast to add trillions to the world economy, creating entirely new markets and value chains.
                  </p>
                  <ul className="mt-3 space-y-3 text-base text-cyan-100/90">
                      <li className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300"></span>
                          <span>Projected to add $15.7 trillion to the global economy by 2030.</span>
                      </li>
                      <li className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300"></span>
                          <span>Unlocking productivity gains of 40% or more.</span>
                      </li>
                  </ul>
              </div>

              {/* Pillar 6 */}
              <div className="rounded-2xl border-blue-500/40 bg-slate-900/80 p-5 hover:border-blue-300 hover:bg-slate-900 transition-colors">
                  <div className="h-9 w-9 rounded-xl bg-blue-500/20 border border-blue-300/70 flex items-center justify-center mb-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'rgb(147, 197, 253)'}}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-50">
                      The New Core Competency
                  </h3>
                  <p className="mt-2 text-base text-slate-300">
                      AI literacy is the new digital literacy. For professionals and leaders, it's no longer an elective but a core skill required to innovate, lead, and remain competitive.
                  </p>
                  <ul className="mt-3 space-y-3 text-base text-blue-100/90">
                      <li className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-300"></span>
                          <span>Demand for AI-skilled talent is growing exponentially.</span>
                      </li>
                      <li className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-300"></span>
                          <span>Career advancement is now tied to AI proficiency.</span>
                      </li>
                  </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ / Secondary CTA */}
        <section className="bg-slate-950/80 backdrop-blur-sm border-white/10 border-t scroll-mt-24" id="faq">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* FAQ */}
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl tracking-tight font-semibold text-slate-50 mb-6">
                  What makes Lazermouth Technologies University different?
                </h2>
                <div className="space-y-4">
                  {/* Q1 */}
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                    <p className="text-lg font-semibold tracking-tight text-slate-100">
                      Are you a traditional university?
                    </p>
                    <p className="mt-1 text-base text-slate-300">
                      No. We are an <span className="font-semibold text-indigo-300">AI-native, 100% digital school</span>.
                      We focus on short, intense learning experiences that are tightly integrated with modern AI tools,
                      not multi-year programs.
                    </p>
                  </div>
                  {/* Q2 */}
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                    <p className="text-lg font-semibold tracking-tight text-slate-100">
                      Who is this for?
                    </p>
                    <p className="mt-1 text-base text-slate-300">
                      We are built for <span className="text-purple-300">professionals, career-driven individuals,
                      and business owners</span> who want to integrate AI into their daily work, workflows,
                      and strategic decisions.
                    </p>
                  </div>
                  {/* Q3 */}
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                    <p className="text-lg font-semibold tracking-tight text-slate-100">
                      How does the waitlist work?
                    </p>
                    <p className="mt-1 text-base text-slate-300">
                      Add your email, share a bit about your goals, and we’ll invite you when a matching cohort opens.
                      Founding members get priority pricing, limited seats, and direct input into future courses.
                    </p>
                  </div>
                </div>
              </div>

              {/* Secondary CTA Card */}
              <div id="join-waitlist-form" className="rounded-2xl border border-indigo-500/40 bg-slate-900/80 backdrop-blur-sm p-5 sm:p-6 shadow-[0_0_80px_rgba(129,140,248,0.35)] scroll-mt-24">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex bg-slate-950/80 w-7 h-7 border-indigo-200/60 border rounded-lg items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'rgb(199, 210, 254)', width: '16px', height: '16px'}}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path><path d="M4 2C2.8 3.7 2 5.7 2 8"></path><path d="M22 8c0-2.3-.8-4.3-2-6"></path></svg>
                  </div>
                  <p className="text-sm uppercase font-semibold text-indigo-100 tracking-[0.2em]">Join Cohort Waitlist</p>
                </div>
                <h3 className="text-xl tracking-tight font-semibold text-slate-50">
                  Turn AI into your unfair advantage.
                </h3>
                <p className="text-base text-slate-100/90 mt-2">
                  Share your role and goals so we can match you with the right track — whether you’re an operator,
                  manager, executive, or founder.
                </p>

                <form onSubmit={handleFormSubmit} className="mt-4 space-y-3">
                  <div className="space-y-1.5">
                    <label htmlFor="cta-fullname" className="text-base font-medium text-slate-100">
                      Full name
                    </label>
                    <input id="cta-fullname" name="cta-fullname" type="text" placeholder="Your full name" required className="placeholder:text-slate-500 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 text-base text-slate-50 bg-slate-900 w-full border-slate-700 border rounded-lg p-2.5" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cta-email" className="text-base font-medium text-slate-100">
                      Email address
                    </label>
                    <input id="cta-email" name="cta-email" type="email" placeholder="you@example.com" required className="placeholder:text-slate-500 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 text-base text-slate-50 bg-slate-900 w-full border-slate-700 border rounded-lg p-2.5" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cta-phone" className="text-base font-medium text-slate-100">Phone Number (optional)</label>
                    <div className="flex">
                       <select 
                         name="country-code" 
                         value={selectedCountry}
                         onChange={(e) => setSelectedCountry(e.target.value)}
                         className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-slate-50 bg-slate-800/80 border border-slate-700 rounded-l-lg hover:bg-slate-700 focus:ring-1 focus:outline-none focus:ring-indigo-500 transition-colors"
                       >
                         {countries.map((country) => (
                           <option key={country.code} value={country.code}>
                             {country.code.toUpperCase()} {country.dial_code}
                           </option>
                         ))}
                       </select>
                       <input 
                         id="cta-phone" 
                         name="cta-phone" 
                         type="tel" 
                         placeholder="(555) 123-4567" 
                         className="placeholder:text-slate-500 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 text-base text-slate-50 bg-slate-900 w-full border-slate-700 border rounded-r-lg p-2.5 border-l-0" 
                       />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-base font-medium text-slate-100">
                      Who are you?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => setSelectedRole('Professional')} className={`group rounded-lg border bg-slate-900 px-3 py-2 text-base text-slate-100 text-left hover:bg-slate-800/80 transition-colors ${selectedRole === 'Professional' ? 'border-indigo-400' : 'border-slate-700 hover:border-slate-500'}`}>
                        Professional
                      </button>
                      <button type="button" onClick={() => setSelectedRole('Career leader')} className={`group rounded-lg border bg-slate-900 px-3 py-2 text-base text-slate-100 text-left hover:bg-slate-800/80 transition-colors ${selectedRole === 'Career leader' ? 'border-indigo-400' : 'border-slate-700 hover:border-slate-500'}`}>
                        Career leader
                      </button>
                      <button type="button" onClick={() => setSelectedRole('Business owner / Founder')} className={`group rounded-lg border bg-slate-900 px-3 py-2 text-base text-slate-100 text-left hover:bg-slate-800/80 transition-colors ${selectedRole === 'Business owner / Founder' ? 'border-indigo-400' : 'border-slate-700 hover:border-slate-500'}`}>
                        Business owner / Founder
                      </button>
                      <button type="button" onClick={() => setSelectedRole('Novice')} className={`group rounded-lg border bg-slate-900 px-3 py-2 text-base text-slate-100 text-left hover:bg-slate-800/80 transition-colors ${selectedRole === 'Novice' ? 'border-indigo-400' : 'border-slate-700 hover:border-slate-500'}`}>
                        Novice
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="expectations" className="text-base font-medium text-slate-100">What are your expectations (optional)?</label>
                    <div className="relative">
                      <select
                        id="expectations"
                        name="expectations"
                        className="w-full appearance-none rounded-lg border border-slate-700 bg-slate-900 p-2.5 pr-10 text-base text-slate-50 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
                      >
                        <option value="">Select your primary expectation...</option>
                        {expectationsOptions.map((option, index) => (
                          <option key={index} value={option}>{option}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="!mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2.5 text-base font-semibold tracking-tight text-white shadow-lg shadow-indigo-500/40 hover:from-indigo-400 hover:to-purple-500 hover:shadow-indigo-400/60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 transition-all">
                    Join
                  </button>
                  <p className="!mt-2 text-sm text-slate-400">
                    By joining, you agree to receive a small number of launch and cohort-related emails. No spam.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm tracking-[0.2em] font-semibold uppercase text-slate-300">
              Lazermouth Technologies University
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span>AI-native · 100% digital · Global-first</span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span>© {year} Lazermouth Technologies University</span>
          </div>
        </div>
      </footer>
      {showPopup && <ThankYouPopup onClose={() => setShowPopup(false)} />}
    </div>
  );
};


const App: React.FC = () => {
  const [page, setPage] = useState('home'); // 'home', 'adminLogin', 'adminDashboard'
  const [waitlistUsers, setWaitlistUsers] = useState<WaitlistUser[]>([]);

  const handleAddWaitlistUser = (user: Omit<WaitlistUser, 'joined'>) => {
    const newUser: WaitlistUser = {
      ...user,
      joined: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };
    setWaitlistUsers(prevUsers => [...prevUsers, newUser]);
  };

  let pageContent;
  switch (page) {
    case 'adminLogin':
      pageContent = <AdminLoginPage setPage={setPage} />;
      break;
    case 'adminDashboard':
      pageContent = <AdminDashboardPage setPage={setPage} waitlistUsers={waitlistUsers} />;
      break;
    default:
      pageContent = <LandingPage setPage={setPage} onAddToWaitlist={handleAddWaitlistUser} />;
      break;
  }
  
  return (
    <>
      <ParticleBackground />
      {pageContent}
    </>
  )
};

export default App;