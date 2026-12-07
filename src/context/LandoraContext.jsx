import { useEffect, useMemo, useState, useCallback } from 'react';
import { INITIAL_PROJECTS } from '../data/projects';
import { INITIAL_PLOTS } from '../data/plots';
import { INITIAL_ENQUIRIES } from '../data/enquiries';
import { DEMO_ACCOUNTS, INITIAL_USERS } from '../data/users';
import { LandoraContext } from './useLandora';

const STORAGE_KEY = 'landora_estates_demo_v1';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'enquiry',
    title: 'New Plot Enquiry Received',
    message: 'Neha Joshi enquired about Plot EG-103 in Landora Emerald Grove.',
    time: 'Just now',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'assignment',
    title: 'Lead Assigned',
    message: 'Plot CG-201 enquiry from Shruti & Vivek Verma assigned to Rohan Kulkarni.',
    time: '35 mins ago',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'plot',
    title: 'Plot Status Updated',
    message: 'Plot VI-403 in Vertex Industrial Corridor changed to Booked.',
    time: '2 hours ago',
    read: true,
  },
];

const DEFAULT_SETTINGS = {
  companyName: 'Landora Estates',
  tagline: 'Discover Your Land. Build Your Future.',
  primaryPhone: '+91 98204 11290',
  whatsappNumber: '919820411290',
  supportEmail: 'advisory@landoraestates.com',
  headquarters: 'Level 9, Solitaire Corporate Pavilion, Pune 411001',
  enablePublicEnquiries: true,
  showPricesOnLayout: true,
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function LandoraProvider({ children }) {
  const saved = useMemo(() => loadInitialState(), []);

  const [projects, setProjects] = useState(saved?.projects || INITIAL_PROJECTS);
  const [plots, setPlots] = useState(saved?.plots || INITIAL_PLOTS);
  const [enquiries, setEnquiries] = useState(saved?.enquiries || INITIAL_ENQUIRIES);
  const [users, setUsers] = useState(saved?.users || INITIAL_USERS);
  const [notifications, setNotifications] = useState(
    saved?.notifications || INITIAL_NOTIFICATIONS
  );
  const [settings, setSettings] = useState(saved?.settings || DEFAULT_SETTINGS);
  const [currentUser, setCurrentUser] = useState(saved?.currentUser || null);
  const [toasts, setToasts] = useState([]);

  // Persist frontend presentation state in browser localStorage for reload continuity
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          projects,
          plots,
          enquiries,
          users,
          notifications,
          settings,
          currentUser,
        })
      );
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [projects, plots, enquiries, users, notifications, settings, currentUser]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushNotification = useCallback((type, title, message) => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      type,
      title,
      message,
      time: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 25));
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  // --- Demo Role Authentication Simulation ---
  const loginWithCredentials = useCallback(
    (email, password) => {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const account = DEMO_ACCOUNTS.find(
        (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
      );
      if (!account) {
        return { ok: false, error: 'Invalid demo credentials. Use one of the preset demo accounts.' };
      }
      const matchedUser =
        users.find((u) => u.email.toLowerCase() === normalizedEmail) || {
          id: account.userId,
          name: account.name,
          email: account.email,
          role: account.role,
          status: 'Active',
        };
      if (matchedUser.status === 'Inactive') {
        return { ok: false, error: 'This user account is currently marked Inactive.' };
      }
      setCurrentUser(matchedUser);
      showToast(`Signed in as ${matchedUser.name} (${matchedUser.role})`);
      return { ok: true, user: matchedUser };
    },
    [users, showToast]
  );

  const loginAsDemoRole = useCallback(
    (roleName) => {
      const account = DEMO_ACCOUNTS.find((a) => a.role === roleName);
      if (!account) return;
      const matchedUser =
        users.find((u) => u.email.toLowerCase() === account.email.toLowerCase()) || {
          id: account.userId,
          name: account.name,
          email: account.email,
          role: account.role,
          status: 'Active',
        };
      setCurrentUser(matchedUser);
      showToast(`Switched to ${matchedUser.role} view`);
    },
    [users, showToast]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    showToast('Signed out of Admin Portal', 'info');
  }, [showToast]);

  // --- Plot CRUD ---
  const addPlot = useCallback(
    (plotData) => {
      const project = projects.find((p) => p.id === plotData.projectId);
      const newPlot = {
        ...plotData,
        id: `plot-${Date.now()}`,
        projectName: project ? project.name : plotData.projectName,
        location: project ? project.location : plotData.location,
        area: Number(plotData.area) || 2000,
        price: Number(plotData.price) || 5000000,
        amenities: Array.isArray(plotData.amenities)
          ? plotData.amenities
          : String(plotData.amenities || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
        nearbyLandmarks: Array.isArray(plotData.nearbyLandmarks)
          ? plotData.nearbyLandmarks
          : String(plotData.nearbyLandmarks || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
        images:
          Array.isArray(plotData.images) && plotData.images.length > 0
            ? plotData.images
            : [
                'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
              ],
      };
      setPlots((prev) => [newPlot, ...prev]);
      pushNotification(
        'plot',
        'New Plot Added',
        `Plot ${newPlot.plotNumber} added to ${newPlot.projectName}.`
      );
      showToast(`Plot ${newPlot.plotNumber} created`);
      return newPlot;
    },
    [projects, pushNotification, showToast]
  );

  const updatePlot = useCallback(
    (id, updates) => {
      const project = projects.find((p) => p.id === updates.projectId);
      setPlots((prev) =>
        prev.map((plot) => {
          if (plot.id !== id) return plot;
          const next = {
            ...plot,
            ...updates,
            projectName: project ? project.name : updates.projectName || plot.projectName,
            location: project ? project.location : updates.location || plot.location,
            area: Number(updates.area ?? plot.area),
            price: Number(updates.price ?? plot.price),
          };
          return next;
        })
      );
      if (updates.status) {
        pushNotification(
          'plot',
          'Plot Status Updated',
          `Plot ${updates.plotNumber || id} marked as ${updates.status}.`
        );
      }
      showToast('Plot inventory updated');
    },
    [projects, pushNotification, showToast]
  );

  const updatePlotStatus = useCallback(
    (id, newStatus) => {
      let targetNumber = '';
      setPlots((prev) =>
        prev.map((plot) => {
          if (plot.id !== id) return plot;
          targetNumber = plot.plotNumber;
          return { ...plot, status: newStatus };
        })
      );
      if (targetNumber) {
        pushNotification(
          'plot',
          'Plot Availability Changed',
          `Plot ${targetNumber} is now ${newStatus}.`
        );
      }
      showToast(`Plot ${targetNumber || ''} marked ${newStatus}`);
    },
    [pushNotification, showToast]
  );

  const deletePlot = useCallback(
    (id) => {
      const target = plots.find((p) => p.id === id);
      setPlots((prev) => prev.filter((p) => p.id !== id));
      showToast(`Plot ${target?.plotNumber || ''} deleted`, 'info');
    },
    [plots, showToast]
  );

  // --- Project CRUD ---
  const addProject = useCallback(
    (projectData) => {
      const newProject = {
        ...projectData,
        id: `proj-${Date.now()}`,
        totalAcres: Number(projectData.totalAcres) || 20,
        startingPrice: Number(projectData.startingPrice) || 5000000,
        totalPlotsPlanned: Number(projectData.totalPlotsPlanned) || 10,
        featured: Boolean(projectData.featured),
        coverImage:
          projectData.coverImage ||
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
        gallery: projectData.gallery?.length
          ? projectData.gallery
          : [
              projectData.coverImage ||
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
            ],
        amenities: Array.isArray(projectData.amenities)
          ? projectData.amenities
          : String(projectData.amenities || 'Gated Security, Paved Roads, Underground Utilities')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
        highlights: Array.isArray(projectData.highlights)
          ? projectData.highlights
          : String(projectData.highlights || 'RERA Approved Layout, Clear Title Deed')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
      };
      setProjects((prev) => [newProject, ...prev]);
      pushNotification(
        'project',
        'New Project Launched',
        `${newProject.name} in ${newProject.location} added to portfolio.`
      );
      showToast(`${newProject.name} added`);
      return newProject;
    },
    [pushNotification, showToast]
  );

  const updateProject = useCallback(
    (id, updates) => {
      setProjects((prev) =>
        prev.map((proj) =>
          proj.id === id
            ? {
                ...proj,
                ...updates,
                totalAcres: Number(updates.totalAcres ?? proj.totalAcres),
                startingPrice: Number(updates.startingPrice ?? proj.startingPrice),
              }
            : proj
        )
      );
      if (updates.name || updates.location) {
        setPlots((prev) =>
          prev.map((plot) =>
            plot.projectId === id
              ? {
                  ...plot,
                  projectName: updates.name || plot.projectName,
                  location: updates.location || plot.location,
                }
              : plot
          )
        );
      }
      showToast('Project details updated');
    },
    [showToast]
  );

  const deleteProject = useCallback(
    (id) => {
      const target = projects.find((p) => p.id === id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setPlots((prev) => prev.filter((pl) => pl.projectId !== id));
      showToast(`Project ${target?.name || ''} removed`, 'info');
    },
    [projects, showToast]
  );

  // --- Enquiry / CRM Actions ---
  const addEnquiry = useCallback(
    (enquiryData) => {
      const today = new Date().toISOString().split('T')[0];
      const salesUsers = users.filter(
        (u) => u.role === 'Sales Executive' && u.status === 'Active'
      );
      const autoAssignee =
        enquiryData.assignedTo ||
        (salesUsers.length > 0
          ? salesUsers[enquiries.length % salesUsers.length].name
          : 'Rohan Kulkarni');

      const newEnquiry = {
        id: `enq-${Date.now()}`,
        customerName: enquiryData.customerName,
        phone: enquiryData.phone,
        email: enquiryData.email,
        interestedProjectId: enquiryData.interestedProjectId || '',
        interestedProject: enquiryData.interestedProject || 'General Portfolio',
        interestedPlotId: enquiryData.interestedPlotId || '',
        interestedPlot: enquiryData.interestedPlot || 'Any Available Plot',
        enquiryDate: today,
        assignedTo: autoAssignee,
        leadStatus: 'New',
        source: enquiryData.source || 'Public Website',
        notes: enquiryData.message
          ? [
              {
                id: `note-${Date.now()}`,
                date: today,
                author: 'Customer Enquiry',
                text: enquiryData.message,
              },
            ]
          : [],
      };
      setEnquiries((prev) => [newEnquiry, ...prev]);
      pushNotification(
        'enquiry',
        'New Customer Enquiry',
        `${newEnquiry.customerName} enquired about ${newEnquiry.interestedPlot} (${newEnquiry.interestedProject}).`
      );
      showToast('Enquiry submitted! Our advisory team will reach out shortly.');
      return newEnquiry;
    },
    [users, enquiries.length, pushNotification, showToast]
  );

  const updateEnquiryStatus = useCallback(
    (id, newStatus) => {
      let customer = '';
      setEnquiries((prev) =>
        prev.map((enq) => {
          if (enq.id !== id) return enq;
          customer = enq.customerName;
          return { ...enq, leadStatus: newStatus };
        })
      );
      showToast(`Lead ${customer} updated to ${newStatus}`);
    },
    [showToast]
  );

  const assignEnquiry = useCallback(
    (id, executiveName) => {
      let customer = '';
      setEnquiries((prev) =>
        prev.map((enq) => {
          if (enq.id !== id) return enq;
          customer = enq.customerName;
          return { ...enq, assignedTo: executiveName };
        })
      );
      pushNotification(
        'assignment',
        'Lead Reassigned',
        `${customer || 'Enquiry'} assigned to ${executiveName}.`
      );
      showToast(`Assigned to ${executiveName}`);
    },
    [pushNotification, showToast]
  );

  const addEnquiryNote = useCallback(
    (id, noteText, authorName) => {
      if (!noteText?.trim()) return;
      const today = new Date().toISOString().split('T')[0];
      setEnquiries((prev) =>
        prev.map((enq) =>
          enq.id === id
            ? {
                ...enq,
                notes: [
                  {
                    id: `note-${Date.now()}`,
                    date: today,
                    author: authorName || currentUser?.name || 'Admin',
                    text: noteText.trim(),
                  },
                  ...enq.notes,
                ],
              }
            : enq
        )
      );
      showToast('Follow-up note added');
    },
    [currentUser, showToast]
  );

  // --- User Management (Super Admin) ---
  const addUser = useCallback(
    (userData) => {
      const newUser = {
        ...userData,
        id: `user-${Date.now()}`,
        status: userData.status || 'Active',
        joinedDate: new Date().toISOString().split('T')[0],
      };
      setUsers((prev) => [newUser, ...prev]);
      showToast(`${newUser.name} added as ${newUser.role}`);
      return newUser;
    },
    [showToast]
  );

  const updateUser = useCallback(
    (id, updates) => {
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...updates } : u))
      );
      if (currentUser?.id === id) {
        setCurrentUser((prev) => ({ ...prev, ...updates }));
      }
      showToast('Team member updated');
    },
    [currentUser, showToast]
  );

  const toggleUserStatus = useCallback(
    (id) => {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === id
            ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' }
            : u
        )
      );
      showToast('User status toggled');
    },
    [showToast]
  );

  const deleteUser = useCallback(
    (id) => {
      if (currentUser?.id === id) {
        showToast('Cannot delete the currently active user', 'error');
        return;
      }
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showToast('User removed', 'info');
    },
    [currentUser, showToast]
  );

  const updateSettings = useCallback(
    (updates) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      showToast('Presentation settings updated');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setProjects(INITIAL_PROJECTS);
    setPlots(INITIAL_PLOTS);
    setEnquiries(INITIAL_ENQUIRIES);
    setUsers(INITIAL_USERS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSettings(DEFAULT_SETTINGS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('All data reset to default Landora Estates catalog');
  }, [showToast]);

  // Derived Analytics
  const stats = useMemo(() => {
    const totalProjects = projects.length;
    const totalPlots = plots.length;
    const availablePlots = plots.filter((p) => p.status === 'Available').length;
    const bookedPlots = plots.filter((p) => p.status === 'Booked').length;
    const soldPlots = plots.filter((p) => p.status === 'Sold').length;
    const totalEnquiries = enquiries.length;
    const newLeads = enquiries.filter((e) => e.leadStatus === 'New').length;
    const convertedLeads = enquiries.filter((e) => e.leadStatus === 'Converted').length;
    const conversionRate =
      totalEnquiries > 0 ? Math.round((convertedLeads / totalEnquiries) * 100) : 0;

    return {
      totalProjects,
      totalPlots,
      availablePlots,
      bookedPlots,
      soldPlots,
      totalEnquiries,
      newLeads,
      convertedLeads,
      conversionRate,
    };
  }, [projects, plots, enquiries]);

  const value = {
    projects,
    plots,
    enquiries,
    users,
    notifications,
    settings,
    currentUser,
    toasts,
    stats,
    showToast,
    dismissToast,
    markNotificationRead,
    markAllNotificationsRead,
    loginWithCredentials,
    loginAsDemoRole,
    logout,
    addPlot,
    updatePlot,
    updatePlotStatus,
    deletePlot,
    addProject,
    updateProject,
    deleteProject,
    addEnquiry,
    updateEnquiryStatus,
    assignEnquiry,
    addEnquiryNote,
    addUser,
    updateUser,
    toggleUserStatus,
    deleteUser,
    updateSettings,
    resetDemoData,
  };

  return <LandoraContext.Provider value={value}>{children}</LandoraContext.Provider>;
}
