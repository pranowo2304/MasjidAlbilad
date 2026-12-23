import React, { useState, useEffect } from 'react';
import { Transaction, Budget, Donor, ZiswafRecord, DonationEvent, AppNotification, UnitType, UserRole, FoundationSettings, FoundationOfficial, FoundationDivision, SystemUser, BankAccount, Branch } from './types';
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS, INITIAL_DONORS, INITIAL_NOTIFICATIONS, INITIAL_ZISWAF, INITIAL_DONATION_EVENTS, INITIAL_FOUNDATION_SETTINGS, INITIAL_OFFICIALS, INITIAL_DIVISIONS, INITIAL_USERS, INITIAL_BANK_ACCOUNTS, INITIAL_BRANCHES } from './data/seedData';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { TransactionsView } from './components/TransactionsView';
import { UnitsView } from './components/UnitsView';
import { BudgetView } from './components/BudgetView';
import { ReportsView } from './components/ReportsView';
import { DonorsView } from './components/DonorsView';
import { ZiswafView } from './components/ZiswafView';
import { DonationEventsView } from './components/DonationEventsView';
import { SettingsView } from './components/SettingsView';
import { TransactionFormView } from './components/TransactionFormView';
import { ReceiptModal } from './components/ReceiptModal';
import { PublicPortalView } from './components/PublicPortalView';
import { AnalyticsView } from './components/AnalyticsView';
import { fetchCollection, fetchDocument, saveDocument, deleteDocument, checkFirestoreConnection } from './services/firestoreService';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('al_bilad_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const saved = localStorage.getItem('al_bilad_budgets');
    return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
  });

  const [donors, setDonors] = useState<Donor[]>(() => {
    const saved = localStorage.getItem('al_bilad_donors');
    return saved ? JSON.parse(saved) : INITIAL_DONORS;
  });

  const [ziswafList, setZiswafList] = useState<ZiswafRecord[]>(() => {
    const saved = localStorage.getItem('al_bilad_ziswaf');
    return saved ? JSON.parse(saved) : INITIAL_ZISWAF;
  });

  const [donationEvents, setDonationEvents] = useState<DonationEvent[]>(() => {
    const saved = localStorage.getItem('al_bilad_donation_events');
    return saved ? JSON.parse(saved) : INITIAL_DONATION_EVENTS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('al_bilad_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [settings, setSettings] = useState<FoundationSettings>(() => {
    const saved = localStorage.getItem('al_bilad_settings');
    return saved ? JSON.parse(saved) : INITIAL_FOUNDATION_SETTINGS;
  });

  const [officials, setOfficials] = useState<FoundationOfficial[]>(() => {
    const saved = localStorage.getItem('al_bilad_officials');
    return saved ? JSON.parse(saved) : INITIAL_OFFICIALS;
  });

  const [divisions, setDivisions] = useState<FoundationDivision[]>(() => {
    const saved = localStorage.getItem('al_bilad_divisions');
    return saved ? JSON.parse(saved) : INITIAL_DIVISIONS;
  });

  const [users, setUsers] = useState<SystemUser[]>(() => {
    const saved = localStorage.getItem('al_bilad_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>(() => {
    const saved = localStorage.getItem('al_bilad_bank_accounts');
    return saved ? JSON.parse(saved) : INITIAL_BANK_ACCOUNTS;
  });

  const [branches, setBranches] = useState<Branch[]>(() => {
    const saved = localStorage.getItem('al_bilad_branches');
    return saved ? JSON.parse(saved) : INITIAL_BRANCHES;
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedUnitFilter, setSelectedUnitFilter] = useState<UnitType | 'all'>('all');
  
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('Super Admin');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('al_bilad_dark') === 'true';
  });

  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [selectedReceiptTransaction, setSelectedReceiptTransaction] = useState<Transaction | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Sync with Firestore on mount (Robust Cloud-First Single Source of Truth)
  useEffect(() => {
    let isMounted = true;
    const timer = setTimeout(() => {
      if (isMounted) setIsLoading(false);
    }, 3500);

    (async () => {
      try {
        // 1. Settings
        const cloudSettings = await fetchDocument<FoundationSettings>('settings', 'main');
        if (cloudSettings) {
          setSettings(cloudSettings);
          localStorage.setItem('al_bilad_settings', JSON.stringify(cloudSettings));
        } else {
          saveDocument('settings', INITIAL_FOUNDATION_SETTINGS, 'main');
        }

        // 2. Officials
        const cloudOfficials = await fetchCollection<FoundationOfficial>('officials');
        if (cloudOfficials && cloudOfficials.length > 0) {
          setOfficials(cloudOfficials);
          localStorage.setItem('al_bilad_officials', JSON.stringify(cloudOfficials));
        } else {
          INITIAL_OFFICIALS.forEach(o => saveDocument('officials', o));
        }

        // 3. Divisions
        const cloudDivisions = await fetchCollection<FoundationDivision>('divisions');
        if (cloudDivisions && cloudDivisions.length > 0) {
          setDivisions(cloudDivisions);
          localStorage.setItem('al_bilad_divisions', JSON.stringify(cloudDivisions));
        } else {
          INITIAL_DIVISIONS.forEach(div => saveDocument('divisions', div));
        }

        // 4. Users
        const cloudUsers = await fetchCollection<SystemUser>('users');
        if (cloudUsers && cloudUsers.length > 0) {
          setUsers(cloudUsers);
          localStorage.setItem('al_bilad_users', JSON.stringify(cloudUsers));
        } else {
          INITIAL_USERS.forEach(u => saveDocument('users', u));
        }

        // 5. Bank Accounts
        const cloudBank = await fetchCollection<BankAccount>('bankAccounts');
        if (cloudBank && cloudBank.length > 0) {
          setBankAccounts(cloudBank);
          localStorage.setItem('al_bilad_bank_accounts', JSON.stringify(cloudBank));
        } else {
          INITIAL_BANK_ACCOUNTS.forEach(ba => saveDocument('bankAccounts', ba));
        }

        // 6. Branches
        const cloudBranches = await fetchCollection<Branch>('branches');
        if (cloudBranches && cloudBranches.length > 0) {
          setBranches(cloudBranches);
          localStorage.setItem('al_bilad_branches', JSON.stringify(cloudBranches));
        } else {
          INITIAL_BRANCHES.forEach(br => saveDocument('branches', br));
        }

        // 7. Transactions
        const cloudTrx = await fetchCollection<Transaction>('transactions');
        if (cloudTrx && cloudTrx.length > 0) {
          setTransactions(cloudTrx);
          localStorage.setItem('al_bilad_transactions', JSON.stringify(cloudTrx));
        } else {
          INITIAL_TRANSACTIONS.forEach(t => saveDocument('transactions', t));
        }

        // 8. Donation Events
        const cloudEvents = await fetchCollection<DonationEvent>('donationEvents');
        if (cloudEvents && cloudEvents.length > 0) {
          setDonationEvents(cloudEvents);
          localStorage.setItem('al_bilad_donation_events', JSON.stringify(cloudEvents));
        } else {
          INITIAL_DONATION_EVENTS.forEach(e => saveDocument('donationEvents', e));
        }

        // 9. Ziswaf
        const cloudZiswaf = await fetchCollection<ZiswafRecord>('ziswafRecords');
        if (cloudZiswaf && cloudZiswaf.length > 0) {
          setZiswafList(cloudZiswaf);
          localStorage.setItem('al_bilad_ziswaf', JSON.stringify(cloudZiswaf));
        } else {
          INITIAL_ZISWAF.forEach(z => saveDocument('ziswafRecords', z));
        }

        // 10. Donors
        const cloudDonors = await fetchCollection<Donor>('donors');
        if (cloudDonors && cloudDonors.length > 0) {
          setDonors(cloudDonors);
          localStorage.setItem('al_bilad_donors', JSON.stringify(cloudDonors));
        } else {
          INITIAL_DONORS.forEach(d => saveDocument('donors', d));
        }

        // 11. Budgets
        const cloudBudgets = await fetchCollection<Budget>('budgetItems');
        if (cloudBudgets && cloudBudgets.length > 0) {
          setBudgets(cloudBudgets);
          localStorage.setItem('al_bilad_budgets', JSON.stringify(cloudBudgets));
        } else {
          INITIAL_BUDGETS.forEach(b => saveDocument('budgetItems', b));
        }

      } catch (err) {
        console.warn('Error loading from cloud:', err);
      } finally {
        if (isMounted) {
          clearTimeout(timer);
          setIsLoading(false);
        }
      }
    })();


    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('al_bilad_transactions', JSON.stringify(transactions));
    transactions.forEach(t => saveDocument('transactions', t));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('al_bilad_budgets', JSON.stringify(budgets));
    budgets.forEach(b => saveDocument('budgetItems', b));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem('al_bilad_donors', JSON.stringify(donors));
    donors.forEach(d => saveDocument('donors', d));
  }, [donors]);

  useEffect(() => {
    localStorage.setItem('al_bilad_ziswaf', JSON.stringify(ziswafList));
    ziswafList.forEach(z => saveDocument('ziswafRecords', z));
  }, [ziswafList]);

  useEffect(() => {
    localStorage.setItem('al_bilad_donation_events', JSON.stringify(donationEvents));
    donationEvents.forEach(e => saveDocument('donationEvents', e));
  }, [donationEvents]);

  useEffect(() => {
    localStorage.setItem('al_bilad_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('al_bilad_settings', JSON.stringify(settings));
    saveDocument('settings', settings, 'main');
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('al_bilad_officials', JSON.stringify(officials));
    officials.forEach(o => saveDocument('officials', o));
  }, [officials]);

  useEffect(() => {
    localStorage.setItem('al_bilad_divisions', JSON.stringify(divisions));
    divisions.forEach(d => saveDocument('divisions', d));
  }, [divisions]);

  useEffect(() => {
    localStorage.setItem('al_bilad_users', JSON.stringify(users));
    users.forEach(u => saveDocument('users', u));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('al_bilad_bank_accounts', JSON.stringify(bankAccounts));
    bankAccounts.forEach(ba => saveDocument('bankAccounts', ba));
  }, [bankAccounts]);

  useEffect(() => {
    localStorage.setItem('al_bilad_branches', JSON.stringify(branches));
    branches.forEach(b => saveDocument('branches', b));
  }, [branches]);

  useEffect(() => {
    localStorage.setItem('al_bilad_dark', darkMode ? 'true' : 'false');
  }, [darkMode]);

  // Adjust unit filter if role is specific treasurer
  useEffect(() => {
    if (currentUserRole === 'Bendahara Masjid') setSelectedUnitFilter('masjid');
    else if (currentUserRole === 'Bendahara TK') setSelectedUnitFilter('tk');
    else if (currentUserRole === 'Bendahara Pesantren') setSelectedUnitFilter('pesantren');
  }, [currentUserRole]);

  // Calculate total balance across all active transactions
  const totalIn = transactions.filter(t => t.type === 'in').reduce((sum, t) => sum + t.amount, 0);
  const totalOut = transactions.filter(t => t.type === 'out').reduce((sum, t) => sum + t.amount, 0);
  const totalBalance = totalIn - totalOut;

  const handleSaveTransaction = (trx: Transaction) => {
    let enforcedUnit = trx.unit;
    if (currentUserRole === 'Bendahara Masjid') enforcedUnit = 'masjid';
    else if (currentUserRole === 'Bendahara TK') enforcedUnit = 'tk';
    else if (currentUserRole === 'Bendahara Pesantren') enforcedUnit = 'pesantren';

    const finalTrx = { ...trx, unit: enforcedUnit };

    if (editingTransaction) {
      setTransactions(transactions.map(t => t.id === finalTrx.id ? finalTrx : t));
      setEditingTransaction(null);
    } else {
      setTransactions([finalTrx, ...transactions]);
      if (finalTrx.eventId && finalTrx.type === 'in') {
        setDonationEvents(donationEvents.map(ev => 
          ev.id === finalTrx.eventId 
            ? { ...ev, collectedAmount: ev.collectedAmount + finalTrx.amount } 
            : ev
        ));
      }
    }
    saveDocument('transactions', finalTrx);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
    deleteDocument('transactions', id);
  };

  const handleClearTransactions = async () => {
    if (!window.confirm('Apakah Anda yakin ingin mengosongkan seluruh data transaksi, ZISWAF, donatur, dan anggaran di database?')) return;
    
    try {
      setIsLoading(true);
      await Promise.all([
        ...transactions.map(t => deleteDocument('transactions', t.id)),
        ...ziswafList.map(z => deleteDocument('ziswafRecords', z.id)),
        ...donationEvents.map(e => deleteDocument('donationEvents', e.id)),
        ...donors.map(d => deleteDocument('donors', d.id)),
        ...budgets.map(b => deleteDocument('budgetItems', b.id))
      ]);

      setTransactions([]);
      setZiswafList([]);
      setDonationEvents([]);
      setDonors([]);
      setBudgets([]);

      localStorage.removeItem('al_bilad_transactions');
      localStorage.removeItem('al_bilad_ziswaf');
      localStorage.removeItem('al_bilad_donation_events');
      localStorage.removeItem('al_bilad_donors');
      localStorage.removeItem('al_bilad_budgets');

      alert('Semua data transaksi di database berhasil dikosongkan.');
    } catch (e) {
      console.error('Error clearing transactions:', e);
      alert('Terjadi kesalahan saat mengosongkan data.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetToSeed = async () => {
    if (!window.confirm('Muat ulang data dummy awal ke database?')) return;
    try {
      setIsLoading(true);
      await Promise.all([
        ...INITIAL_TRANSACTIONS.map(t => saveDocument('transactions', t)),
        ...INITIAL_BUDGETS.map(b => saveDocument('budgetItems', b)),
        ...INITIAL_DONORS.map(d => saveDocument('donors', d)),
        ...INITIAL_ZISWAF.map(z => saveDocument('ziswafRecords', z)),
        ...INITIAL_DONATION_EVENTS.map(e => saveDocument('donationEvents', e))
      ]);
      
      setTransactions(INITIAL_TRANSACTIONS);
      setBudgets(INITIAL_BUDGETS);
      setDonors(INITIAL_DONORS);
      setZiswafList(INITIAL_ZISWAF);
      setDonationEvents(INITIAL_DONATION_EVENTS);
      alert('Data dummy awal berhasil dimuat ulang ke database.');
    } catch (e) {
      console.error('Error resetting seed data:', e);
      alert('Terjadi kesalahan saat memuat ulang data dummy.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImportTransactions = (newTrx: Transaction[]) => {
    setTransactions([...newTrx, ...transactions]);
    newTrx.forEach(t => saveDocument('transactions', t));
  };

  const handleEditTransaction = (trx: Transaction) => {
    setEditingTransaction(trx);
    setActiveTab('add-transaction');
  };

  const handleAddBudget = (bg: Budget) => {
    setBudgets([bg, ...budgets]);
    saveDocument('budgetItems', bg);
  };

  const handleDeleteBudget = (id: string) => {
    setBudgets(budgets.filter(b => b.id !== id));
    deleteDocument('budgetItems', id);
  };

  const handleAddDonor = (donor: Donor) => {
    setDonors([donor, ...donors]);
    saveDocument('donors', donor);
  };

  const handleAddZiswaf = (item: ZiswafRecord) => {
    setZiswafList([item, ...ziswafList]);
    saveDocument('ziswafRecords', item);
  };

  const handleDeleteZiswaf = (id: string) => {
    setZiswafList(ziswafList.filter(z => z.id !== id));
    deleteDocument('ziswafRecords', id);
  };

  const handleAddDonationEvent = (evt: DonationEvent) => {
    setDonationEvents([evt, ...donationEvents]);
    saveDocument('donationEvents', evt);
  };

  const handleDeleteDonationEvent = (id: string) => {
    setDonationEvents(donationEvents.filter(e => e.id !== id));
    deleteDocument('donationEvents', id);
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-emerald-950 flex flex-col items-center justify-center text-white p-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 text-3xl font-black mb-4 animate-bounce shadow-xl">
          🕌
        </div>
        <h2 className="text-xl font-bold font-serif mb-2">Yayasan Masjid Al Bilad</h2>
        <p className="text-emerald-300 text-sm animate-pulse">Menghubungkan ke Database Cloud...</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-emerald-600 selection:text-white ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedUnitFilter={selectedUnitFilter}
        setSelectedUnitFilter={setSelectedUnitFilter}
        onOpenAddModal={() => {
          setEditingTransaction(null);
          setActiveTab('add-transaction');
        }}
        totalBalance={totalBalance}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        currentUserRole={currentUserRole}
        setCurrentUserRole={setCurrentUserRole}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        logoUrl={settings.logoUrl}
        foundationName={settings.name}
      />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            transactions={transactions}
            selectedUnitFilter={selectedUnitFilter}
            setActiveTab={setActiveTab}
            onOpenAddModal={() => {
              setEditingTransaction(null);
              setActiveTab('add-transaction');
            }}
            onSelectTransaction={(trx) => setSelectedReceiptTransaction(trx)}
          />
        )}

        {activeTab === 'transactions' && (
          <TransactionsView
            transactions={transactions}
            selectedUnitFilter={selectedUnitFilter}
            onOpenAddModal={() => {
              setEditingTransaction(null);
              setActiveTab('add-transaction');
            }}
            onEditTransaction={handleEditTransaction}
            onDeleteTransaction={handleDeleteTransaction}
            onSelectTransaction={(trx) => setSelectedReceiptTransaction(trx)}
            onImportTransactions={handleImportTransactions}
          />
        )}

        {activeTab === 'add-transaction' && (
          <TransactionFormView
            onSave={handleSaveTransaction}
            onCancel={() => {
              setEditingTransaction(null);
              setActiveTab('transactions');
            }}
            initialData={editingTransaction}
            donationEvents={donationEvents}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            transactions={transactions}
            budgets={budgets}
            selectedUnitFilter={selectedUnitFilter}
          />
        )}

        {activeTab === 'ziswaf' && (
          <ZiswafView
            ziswafList={ziswafList}
            onAddZiswaf={handleAddZiswaf}
            onDeleteZiswaf={handleDeleteZiswaf}
          />
        )}

        {activeTab === 'events' && (
          <DonationEventsView
            events={donationEvents}
            onAddEvent={handleAddDonationEvent}
            onDeleteEvent={handleDeleteDonationEvent}
            transactions={transactions}
          />
        )}

        {activeTab === 'units' && (
          <UnitsView
            transactions={transactions}
            onSelectUnitFilter={(unit) => setSelectedUnitFilter(unit)}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetView
            budgets={budgets}
            transactions={transactions}
            onAddBudget={handleAddBudget}
            onDeleteBudget={handleDeleteBudget}
          />
        )}

        {activeTab === 'reports' && (
          <ReportsView transactions={transactions} />
        )}

        {activeTab === 'donors' && (
          <DonorsView donors={donors} onAddDonor={handleAddDonor} />
        )}

        {activeTab === 'public-portal' && (
          <PublicPortalView
            donationEvents={donationEvents}
            onPublicDonationSubmit={(trx, donor) => {
              handleSaveTransaction(trx);
              handleAddDonor(donor);
            }}
            onSwitchToAdmin={() => setActiveTab('dashboard')}
            bankAccounts={bankAccounts}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            onSaveSettings={(s) => {
              setSettings(s);
              saveDocument('settings', s, 'main');
            }}
            officials={officials}
            onSaveOfficial={(off) => {
              setOfficials([off, ...officials]);
              saveDocument('officials', off);
            }}
            onDeleteOfficial={(id) => {
              setOfficials(officials.filter(o => o.id !== id));
              deleteDocument('officials', id);
            }}
            divisions={divisions}
            onSaveDivision={(div) => {
              setDivisions([div, ...divisions]);
              saveDocument('divisions', div);
            }}
            onDeleteDivision={(id) => {
              setDivisions(divisions.filter(d => d.id !== id));
              deleteDocument('divisions', id);
            }}
            users={users}
            onSaveUser={(u) => {
              setUsers([u, ...users]);
              saveDocument('users', u);
            }}
            onDeleteUser={(id) => {
              setUsers(users.filter(u => u.id !== id));
              deleteDocument('users', id);
            }}
            bankAccounts={bankAccounts}
            onSaveBankAccount={(acc) => {
              setBankAccounts([acc, ...bankAccounts]);
              saveDocument('bankAccounts', acc);
            }}
            onDeleteBankAccount={(id) => {
              setBankAccounts(bankAccounts.filter(a => a.id !== id));
              deleteDocument('bankAccounts', id);
            }}
            branches={branches}
            onSaveBranch={(br) => {
              setBranches([br, ...branches]);
              saveDocument('branches', br);
            }}
            onDeleteBranch={(id) => {
              setBranches(branches.filter(b => b.id !== id));
              deleteDocument('branches', id);
            }}
            onClearTransactions={handleClearTransactions}
            onResetToSeed={handleResetToSeed}
          />
        )}
      </main>

      {/* Modals */}
      <ReceiptModal
        transaction={selectedReceiptTransaction}
        onClose={() => setSelectedReceiptTransaction(null)}
      />
    </div>
  );
}
