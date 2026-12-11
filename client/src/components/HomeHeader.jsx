function HomeHeader() {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-purple-600 py-5 px-4 sm:px-6 lg:px-8 border-b border-white/15">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-blue-100">
            Citizen Workspace
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Grievance Redressal Dashboard
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-blue-100">
          Lodge complaints, track progress, and manage your profile in one place
        </p>
      </div>
    </header>
  );
}

export default HomeHeader;
