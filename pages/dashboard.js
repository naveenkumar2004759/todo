import Head from 'next/head'

export default function Dashboard() {
	const tasks = [
		{ id: 1, title: 'Review Q3 Financial Reports', time: '9:00 AM', priority: 'HIGH' },
		{ id: 2, title: 'Client Onboarding Sync', time: '11:30 AM', priority: 'MEDIUM' },
		{ id: 3, title: 'Inbox Zero: Sort Emails', time: '8:00 AM', priority: 'LOW', done: true },
		{ id: 4, title: 'Update Project Roadmap', time: '2:00 PM', priority: 'HIGH' },
	]

	return (
		<>
			<Head>
				<title>TaskFlow — Dashboard</title>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>

			<main className="dashboard-container">
				<header className="dash-header">
					<button className="menu-btn">☰</button>
					<h1 className="brand">TaskFlow</h1>
					<div className="avatar" aria-hidden />
				</header>

				<section className="hero-card">
					<h2>Good morning, Alex.</h2>
					<p className="muted">You have 8 tasks to complete today.</p>

					<div className="progress-row">
						<div className="progress-label">Daily Progress</div>
						<div className="progress-meta">5/8 Tasks</div>
					</div>
					<div className="progress-track">
						<div className="progress-bar" style={{ width: '62%' }} />
					</div>
				</section>

				<section className="tasks-section">
					<div className="section-header">
						<h3>Today's Tasks</h3>
						<a className="view-all">View all</a>
					</div>

					<div className="task-list">
						{tasks.map((t) => (
							<div key={t.id} className={`task-card ${t.done ? 'done' : ''}`}>
								<div className="left">
									<div className={`check ${t.done ? 'checked' : ''}`}>{t.done ? '✓' : ''}</div>
									<div className="badge-row">
										<span className={`priority-badge ${t.priority.toLowerCase()}`}>{t.priority}</span>
										<span className="task-time">{t.time}</span>
									</div>
								</div>
								<div className="title">{t.title}</div>
								<div className="drag">⋮</div>
							</div>
						))}
					</div>
				</section>

				<section className="tip-card">
					<div className="tip-content">
						<h4>Productivity Tip</h4>
						<p className="muted">Use the "Focus" timer for complex tasks to increase deep work efficiency by 40%.</p>
						<button className="primary">Try Focus Mode</button>
					</div>
				</section>

				<button className="fab">+</button>

				<nav className="bottom-nav">
					<button className="nav-item active">Tasks</button>
					<button className="nav-item">Calendar</button>
					<button className="nav-item">Focus</button>
					<button className="nav-item">Settings</button>
				</nav>
			</main>
		</>
	)
}
