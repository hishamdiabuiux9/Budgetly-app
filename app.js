const screens = {
  'auth-splash': {
    title: 'Splash Screen',
    subtitle: 'Launch Budgetly: your predictive financial assistant.',
    content: `
      <div class="hero-card">
        <div>
          <h2>Predict, Protect, Prosper.</h2>
          <p>Budgetly helps you stay ahead of your finances with real-time alerts, AI insights, and personalized goals.</p>
        </div>
        <div class="quick-actions">
          <a class="button" href="#auth-onboarding-predict">Start Onboarding</a>
          <button class="button button-secondary" onclick="navigateTo('auth-login')">Already have account</button>
        </div>
      </div>
    `,
  },
  'auth-onboarding-predict': {
    title: 'Onboarding: Predict',
    subtitle: 'Understand your future cash flow with smart forecasting.',
    content: `
      <div class="card">
        <h3>Forecast the months ahead.</h3>
        <p>Budgetly scans patterns, categorizes expenses, and shows your predicted balance for the next 30 days.</p>
        <div class="status-chip">Slide 1 of 3</div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('auth-onboarding-protect')">Next: Protect</button>
        </div>
      </div>
    `,
  },
  'auth-onboarding-protect': {
    title: 'Onboarding: Protect',
    subtitle: 'Safeguard your spending and avoid unexpected fees.',
    content: `
      <div class="card">
        <h3>Automatic alerts for risky activity.</h3>
        <p>Get notified when bills are due, recurring plans change, and when your safety buffer is low.</p>
        <div class="status-chip">Slide 2 of 3</div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('auth-onboarding-prosper')">Next: Prosper</button>
        </div>
      </div>
    `,
  },
  'auth-onboarding-prosper': {
    title: 'Onboarding: Prosper',
    subtitle: 'Build better savings and reach your goals faster.',
    content: `
      <div class="card">
        <h3>Turn income into progress.</h3>
        <p>Create goals, track budgets, and watch your surplus grow with smart recommendations.</p>
        <div class="status-chip">Slide 3 of 3</div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('auth-welcome')">Finish Onboarding</button>
        </div>
      </div>
    `,
  },
  'auth-welcome': {
    title: 'Welcome Screen',
    subtitle: 'Nice to meet you — let’s connect your first account.',
    content: `
      <div class="hero-card">
        <h2>Welcome to Budgetly.</h2>
        <p>Secure setup, smart scanning, and simple controls all in one place.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('auth-signup')">Create Account</button>
          <button class="button button-secondary" onclick="navigateTo('auth-login')">Login</button>
        </div>
      </div>
    `,
  },
  'auth-signup': {
    title: 'Sign Up Screen',
    subtitle: 'Create your account and begin the journey.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Name</label>
          <input type="text" placeholder="Your full name" />
        </div>
        <div class="input-group">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" />
        </div>
        <div class="input-group">
          <label>Password</label>
          <input type="password" placeholder="Create a password" />
        </div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('permission-access')">Continue</button>
        </div>
      </div>
    `,
  },
  'auth-login': {
    title: 'Login Screen',
    subtitle: 'Sign in to access your financial assistant.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" />
        </div>
        <div class="input-group">
          <label>Password</label>
          <input type="password" placeholder="Password" />
        </div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('home-default')">Login</button>
          <button class="button button-secondary" onclick="navigateTo('auth-forgot-password')">Forgot Password</button>
        </div>
      </div>
    `,
  },
  'auth-forgot-password': {
    title: 'Forgot Password Modal',
    subtitle: 'Reset your password securely.',
    content: `
      <div class="modal-card">
        <p>Enter your email and we’ll send a secure reset link.</p>
        <div class="input-group">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" />
        </div>
        <div class="quick-actions">
          <button class="button">Send Reset Link</button>
          <button class="button button-secondary" onclick="navigateTo('auth-login')">Back to Login</button>
        </div>
      </div>
    `,
  },
  'permission-access': {
    title: 'Permission Screen',
    subtitle: 'Grant read-only access to SMS and email for transaction scanning.',
    content: `
      <div class="card">
        <p>Budgetly only reads transaction alerts and receipts to match subscriptions and payments.</p>
        <div class="toggle-row">
          <label><input type="checkbox" checked disabled /> SMS access</label>
          <label><input type="checkbox" checked disabled /> Email access</label>
        </div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('scanning-progress')">Allow Access</button>
        </div>
      </div>
    `,
  },
  'scanning-progress': {
    title: 'Smart Scanning Screen',
    subtitle: 'Analyzing your last 30 days of activity.',
    content: `
      <div class="card" style="text-align:center;">
        <div class="progress-ring">
          <span>
            <div class="progress-value">68%</div>
            <div class="progress-label">Analyzing last 30 days</div>
          </span>
        </div>
        <div class="quick-actions" style="justify-content:center; margin-top:1rem;">
          <button class="button" onclick="navigateTo('financial-setup')">Continue</button>
        </div>
      </div>
    `,
  },
  'financial-setup': {
    title: 'Financial Setup Screen',
    subtitle: 'Add monthly income and choose your primary currency.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Monthly Income</label>
          <input type="text" placeholder="e.g. 24,000" />
        </div>
        <div class="input-group">
          <label>Primary Currency</label>
          <select>
            <option>USD</option>
            <option>AED</option>
            <option>EUR</option>
          </select>
        </div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('home-default')">Finish Setup</button>
          <button class="button button-secondary" onclick="navigateTo('home-default')">Skip for now</button>
        </div>
      </div>
    `,
  },
  'home-default': {
    title: 'Home Dashboard',
    subtitle: 'Default view with a predictive alert.',
    content: `
      <div class="stats-grid">
        <div class="stat-card"><h3>Balance</h3><p>$7,420</p></div>
        <div class="stat-card"><h3>Next Bill</h3><p>$185 in 3 days</p></div>
        <div class="stat-card"><h3>Prediction</h3><p>Safe</p></div>
      </div>
      <div class="card">
        <h3>Predictive Alert</h3>
        <p>Budgetly spotted a potential overspend from subscriptions next week. Review your subscriptions to stay safe.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('alert-detail')">View Alert</button>
        </div>
      </div>
    `,
  },
  'home-all-clear': {
    title: 'Home Dashboard — All Clear',
    subtitle: 'Your accounts are healthy and nothing needs attention.',
    content: `
      <div class="card">
        <h3>All Clear</h3>
        <p>Great job — no threats found for the next 14 days. Maintain your momentum.</p>
      </div>
      <div class="stats-grid">
        <div class="stat-card"><h3>Projected saving</h3><p>$1,250</p></div>
        <div class="stat-card"><h3>Next paycheck</h3><p>2 days</p></div>
      </div>
    `,
  },
  'home-empty': {
    title: 'Home Dashboard — Empty State',
    subtitle: 'Welcome to Budgetly. Let’s connect an account to see your personalized insights.',
    content: `
      <div class="hero-card">
        <h2>Nothing to show yet.</h2>
        <p>Connect your first bank or billing account to populate your dashboard and insights.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('permission-access')">Connect Account</button>
        </div>
      </div>
    `,
  },
  'home-loading': {
    title: 'Home Dashboard — Loading State',
    subtitle: 'Loading your latest data...',
    content: `
      <div class="card">
        <div class="progress-bar"><span></span></div>
        <p style="color: var(--muted); margin-top: 1rem;">Fetching transactions, alerts, and AI predictions.</p>
      </div>
    `,
  },
  'home-offline': {
    title: 'Home Dashboard — Offline',
    subtitle: 'No internet connection detected.',
    content: `
      <div class="card">
        <h3>Offline mode</h3>
        <p>Budgetly can display cached data, but some features are unavailable until you reconnect.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('home-default')">Retry</button>
        </div>
      </div>
    `,
  },
  'alert-detail': {
    title: 'Alert Detail Screen',
    subtitle: 'Review the alert and choose an action.',
    content: `
      <div class="card">
        <h3>Subscription increase detected</h3>
        <p>Your streaming service charge is increasing by 18% next cycle. You can snooze the alert or cancel the plan.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('snooze-modal')">Snooze 24h</button>
          <button class="button button-secondary" onclick="navigateTo('cancel-subscription-modal')">Cancel Subscription</button>
        </div>
      </div>
    `,
  },
  'cancel-subscription-modal': {
    title: 'Cancel Subscription Confirmation Modal',
    subtitle: 'Confirm your cancellation.',
    content: `
      <div class="modal-card">
        <p>Are you sure you want to cancel this subscription? You will lose subscription benefits immediately.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('cancel-success')">Yes, cancel</button>
          <button class="button button-secondary" onclick="navigateTo('alert-detail')">No, keep it</button>
        </div>
      </div>
    `,
  },
  'snooze-modal': {
    title: 'Snooze 24h Confirmation Modal',
    subtitle: 'Delay this alert for one day.',
    content: `
      <div class="modal-card">
        <p>Budgetly will remind you again in 24 hours. You can change this in notification settings anytime.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('alert-detail')">Snooze</button>
          <button class="button button-secondary" onclick="navigateTo('alert-detail')">Cancel</button>
        </div>
      </div>
    `,
  },
  'cancel-success': {
    title: 'Cancel Success Screen',
    subtitle: 'Subscription canceled successfully.',
    content: `
      <div class="hero-card">
        <h2>Subscription canceled</h2>
        <p>Your recurring charge has been removed and Budgetly will keep watching for better savings opportunities.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('home-default')">Return Home</button>
        </div>
      </div>
    `,
  },
  'notification-center': {
    title: 'Notification Center',
    subtitle: 'All recent alerts and messages in one place.',
    content: `
      <div class="card-list">
        <div class="card"><h3>High spend warning</h3><p>Spending is up 22% this week. <a href="#notification-detail">View</a></p></div>
        <div class="card"><h3>New forecast ready</h3><p>Your weekly forecast has been updated. <a href="#notification-detail">Open</a></p></div>
        <div class="card"><h3>Goal progress</h3><p>You're 40% toward your Emergency Fund. <a href="#notification-detail">Review</a></p></div>
      </div>
    `,
  },
  'notification-detail': {
    title: 'Notification Detail Screen',
    subtitle: 'Details for the selected notification.',
    content: `
      <div class="card">
        <h3>High spend warning</h3>
        <p>Budgetly detected large one-time spending in Travel category. Consider trimming next week to stay on track.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('home-default')">Back to Dashboard</button>
        </div>
      </div>
    `,
  },
  'transaction-list': {
    title: 'Transaction List Screen',
    subtitle: 'Review recent activity and categorize transactions.',
    content: `
      <div class="card-list">
        <div class="card"><h3>$45 Grocery</h3><p>Pending • <button class="button button-secondary" onclick="navigateTo('transaction-detail')">Details</button></p></div>
        <div class="card"><h3>$120 Utility</h3><p>Paid • <button class="button button-secondary" onclick="navigateTo('transaction-edit')">Edit</button></p></div>
        <div class="card"><h3>$15 Coffee</h3><p>Pending • <button class="button button-secondary" onclick="navigateTo('transaction-edit')">Categorize</button></p></div>
      </div>
    `,
  },
  'transaction-detail': {
    title: 'Transaction Detail Screen',
    subtitle: 'Inspect the transaction details and tags.',
    content: `
      <div class="card">
        <h3>$45 - Grocery Store</h3>
        <p>Date: Apr 25</p>
        <p>Category: Food</p>
        <p>Payment method: Debit card</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('transaction-edit')">Edit / Categorize</button>
          <button class="button button-secondary" onclick="navigateTo('transaction-list')">Back</button>
        </div>
      </div>
    `,
  },
  'transaction-edit': {
    title: 'Edit / Categorize Screen',
    subtitle: 'Update transaction metadata quickly.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Category</label>
          <select>
            <option>Food</option>
            <option>Travel</option>
            <option>Health</option>
            <option>Utilities</option>
          </select>
        </div>
        <div class="input-group">
          <label>Note</label>
          <input type="text" placeholder="Add a note" />
        </div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('transaction-list')">Save</button>
        </div>
      </div>
    `,
  },
  'transaction-voice-entry': {
    title: 'Voice Entry Screen',
    subtitle: 'Add a new transaction using your voice.',
    content: `
      <div class="card" style="text-align:center;">
        <h3>Tap the mic and speak your expense.</h3>
        <button class="button" onclick="toggleMic()">🎙 Start Recording</button>
        <p id="micStatus" data-active="false" style="color: var(--muted); margin-top: 1rem;">Microphone ready.</p>
      </div>
    `,
  },
  'transaction-auto-logged': {
    title: 'Auto Logged Transaction Screen',
    subtitle: 'Your voice transaction was logged successfully.',
    content: `
      <div class="card">
        <h3>Auto-logged: $24 Coffee</h3>
        <p>Detected merchant: Café Plaza · Category: Food</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('transaction-list')">Confirm</button>
        </div>
      </div>
    `,
  },
  'ai-chat': {
    title: 'AI Chat Screen',
    subtitle: 'Ask Budgetly for insights, recommendations, or what-if scenarios.',
    content: `
      <div class="chat-box">
        <div class="chat-message assistant"><p>Hi there! Ask me anything about your budget, subscriptions, or savings goals.</p></div>
        <div class="chat-message user"><p>What should I do with this month’s surplus?</p></div>
        <div class="chat-message assistant"><p>Consider moving 30% into savings and schedule a review of recurring subscriptions.</p></div>
      </div>
      <div class="input-group" style="margin-top:1rem;">
        <label>Send a message</label>
        <input type="text" placeholder="Type your question..." />
      </div>
      <div class="quick-actions">
        <button class="button">Send</button>
      </div>
    `,
  },
  'ai-prompts': {
    title: 'Suggested Prompts Screen',
    subtitle: 'Quick starter prompts for the AI assistant.',
    content: `
      <div class="card-list">
        <div class="card"><h3>How can I save more this month?</h3></div>
        <div class="card"><h3>Show me subscriptions to review.</h3></div>
        <div class="card"><h3>Project my expenses for next week.</h3></div>
      </div>
    `,
  },
  'ai-insights': {
    title: 'AI Insights Screen',
    subtitle: 'Receive quick intelligence on your financial habits.',
    content: `
      <div class="card">
        <h3>Insight</h3>
        <p>You spend 15% more on dining out after payday. Try moving that money to a separate weekly budget.</p>
      </div>
      <div class="card">
        <h3>Recommended action</h3>
        <p>Review your subscription list to free up $32 this week.</p>
      </div>
    `,
  },
  'weekly-recap': {
    title: 'Weekly Recap Screen',
    subtitle: 'A fast summary of the week’s finances.',
    content: `
      <div class="stats-grid">
        <div class="stat-card"><h3>Spent</h3><p>$842</p></div>
        <div class="stat-card"><h3>Saved</h3><p>$190</p></div>
        <div class="stat-card"><h3>Alerts</h3><p>2</p></div>
      </div>
      <div class="card">
        <h3>Weekly Digest</h3>
        <p>Your spending was steady and your savings improved by 12% compared to last week.</p>
      </div>
    `,
  },
  'whatif-input': {
    title: 'What-If Input Screen',
    subtitle: 'Run a scenario and see the financial result.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Monthly rent increase</label>
          <input type="text" placeholder="e.g. 150" />
        </div>
        <div class="input-group">
          <label>New savings target</label>
          <input type="text" placeholder="e.g. 500" />
        </div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('simulation-result')">Run Simulation</button>
        </div>
      </div>
    `,
  },
  'simulation-result': {
    title: 'Simulation Result Screen',
    subtitle: 'Your simulated scenario result.',
    content: `
      <div class="card">
        <h3>Safe</h3>
        <p>This scenario keeps your account above the buffer level and preserves your savings goal.</p>
        <div class="badge">Safe</div>
      </div>
    `,
  },
  'low-confidence-warning': {
    title: 'Low Confidence Warning Screen',
    subtitle: 'Your simulation has uncertain data.',
    content: `
      <div class="card">
        <h3>Low confidence</h3>
        <p>Budgetly has limited transaction history for this scenario. Review the inputs before taking action.</p>
      </div>
    `,
  },
  'subscriptions-list': {
    title: 'Subscriptions List Screen',
    subtitle: 'View and manage recurring plans.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Streaming Service</h3><p>$12.99 / month <button class="button button-secondary" onclick="navigateTo('subscription-detail')">Open</button></p></div>
        <div class="card"><h3>Cloud Backup</h3><p>$8.49 / month <button class="button button-secondary" onclick="navigateTo('subscription-detail')">Open</button></p></div>
      </div>
      <div class="quick-actions">
        <button class="button" onclick="navigateTo('add-subscription')">Add Subscription</button>
      </div>
    `,
  },
  'subscription-detail': {
    title: 'Subscription Detail Screen',
    subtitle: 'Inspect a recurring service.',
    content: `
      <div class="card">
        <h3>Streaming Service</h3>
        <p>Next payment in 5 days. Price: $12.99/mo. Category: Entertainment.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('cancel-subscription-modal')">Cancel</button>
          <button class="button button-secondary" onclick="navigateTo('subscriptions-list')">Back</button>
        </div>
      </div>
    `,
  },
  'add-subscription': {
    title: 'Add Subscription Screen',
    subtitle: 'Add a new recurring service.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Subscription Name</label>
          <input type="text" placeholder="Enter name" />
        </div>
        <div class="input-group">
          <label>Amount</label>
          <input type="text" placeholder="$0.00" />
        </div>
        <div class="quick-actions">
          <button class="button">Save</button>
        </div>
      </div>
    `,
  },
  'installments-list': {
    title: 'Installments List Screen',
    subtitle: 'Track pending installment payments.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Phone Purchase</h3><p>3 installments left <button class="button button-secondary" onclick="navigateTo('installment-detail')">Details</button></p></div>
        <div class="card"><h3>Laptop Plan</h3><p>5 installments left <button class="button button-secondary" onclick="navigateTo('installment-detail')">Details</button></p></div>
      </div>
      <div class="quick-actions">
        <button class="button" onclick="navigateTo('add-installment')">Add Installment</button>
      </div>
    `,
  },
  'installment-detail': {
    title: 'Installment Detail Screen',
    subtitle: 'Review installment progress and due dates.',
    content: `
      <div class="card">
        <h3>Phone Purchase</h3>
        <p>Remaining amount: $240</p>
        <p>Next payment: $80 on May 2</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('installments-list')">Back</button>
        </div>
      </div>
    `,
  },
  'add-installment': {
    title: 'Add Installment Screen',
    subtitle: 'Set up a new installment plan.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Item</label>
          <input type="text" placeholder="Product or service" />
        </div>
        <div class="input-group">
          <label>Total amount</label>
          <input type="text" placeholder="$0.00" />
        </div>
        <div class="quick-actions">
          <button class="button">Create Plan</button>
        </div>
      </div>
    `,
  },
  'popular-services': {
    title: 'Popular Services Picker Screen',
    subtitle: 'Choose from common recurring services.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Netflix</h3></div>
        <div class="card"><h3>Spotify</h3></div>
        <div class="card"><h3>Amazon Prime</h3></div>
      </div>
    `,
  },
  'custom-installment': {
    title: 'Custom Installment Form Screen',
    subtitle: 'Create a personalized installment schedule.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Title</label>
          <input type="text" placeholder="Enter title" />
        </div>
        <div class="input-group">
          <label>Monthly payment</label>
          <input type="text" placeholder="$0.00" />
        </div>
        <div class="quick-actions">
          <button class="button">Create Custom Plan</button>
        </div>
      </div>
    `,
  },
  'wealth-dashboard': {
    title: 'Wealth Dashboard',
    subtitle: 'A fast view of savings, goals, and investment health.',
    content: `
      <div class="stats-grid">
        <div class="stat-card"><h3>Goal progress</h3><p>62%</p></div>
        <div class="stat-card"><h3>Surplus</h3><p>$1,120</p></div>
        <div class="stat-card"><h3>Investable</h3><p>$3,450</p></div>
      </div>
      <div class="quick-actions">
        <button class="button" onclick="navigateTo('savings-goals')">View Goals</button>
        <button class="button button-secondary" onclick="navigateTo('investment-simulator')">Run Investment</button>
      </div>
    `,
  },
  'surplus-detective': {
    title: 'Surplus Detective Screen',
    subtitle: 'Find hidden pockets of extra cash in your budget.',
    content: `
      <div class="card">
        <h3>Surplus found</h3>
        <p>Budgetly matched an extra $220 in low-value subscriptions you can reallocate.</p>
      </div>
    `,
  },
  'savings-goals': {
    title: 'Savings Goals List Screen',
    subtitle: 'Track your active savings targets.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Eidiya</h3><p>60% complete</p></div>
        <div class="card"><h3>Umrah</h3><p>24% complete</p></div>
      </div>
      <div class="quick-actions">
        <button class="button" onclick="navigateTo('create-goal')">Create Goal</button>
      </div>
    `,
  },
  'goal-detail': {
    title: 'Goal Detail Screen',
    subtitle: 'View progress and next steps for your savings goal.',
    content: `
      <div class="card">
        <h3>Umrah Goal</h3>
        <p>Saved: $3,600 of $15,000</p>
        <div class="progress-bar"><span></span></div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('track-progress')">Track Progress</button>
        </div>
      </div>
    `,
  },
  'create-goal': {
    title: 'Create Goal Screen',
    subtitle: 'Choose a template or create a custom goal.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Eidiya</h3></div>
        <div class="card"><h3>Umrah</h3></div>
        <div class="card"><h3>Custom</h3></div>
      </div>
    `,
  },
  'track-progress': {
    title: 'Track Progress Screen',
    subtitle: 'Monitor goal milestones and streaks.',
    content: `
      <div class="card">
        <h3>Progress</h3>
        <p>You are on track to complete this goal in 8 months if you save $210 per month.</p>
      </div>
    `,
  },
  'budgets-list': {
    title: 'Budgets List Screen',
    subtitle: 'Manage your budgets by category.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Food</h3><p>$320 of $450 used</p></div>
        <div class="card"><h3>Transport</h3><p>$95 of $130 used</p></div>
      </div>
      <div class="quick-actions">
        <button class="button" onclick="navigateTo('create-budget')">Create Budget</button>
      </div>
    `,
  },
  'budget-detail': {
    title: 'Budget Detail Screen',
    subtitle: 'Adjust or review your budget allocations.',
    content: `
      <div class="card">
        <h3>Food Budget</h3>
        <p>Used 71% of your monthly allowance.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('budgets-list')">Back</button>
        </div>
      </div>
    `,
  },
  'create-budget': {
    title: 'Create Budget Screen',
    subtitle: 'Set up a new budget category.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Budget name</label>
          <input type="text" placeholder="e.g. Groceries" />
        </div>
        <div class="input-group">
          <label>Monthly limit</label>
          <input type="text" placeholder="$0.00" />
        </div>
        <div class="quick-actions">
          <button class="button">Create</button>
        </div>
      </div>
    `,
  },
  'investment-simulator': {
    title: 'Investment Simulator Screen',
    subtitle: 'Test scenarios before committing savings.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Monthly investment</label>
          <input type="text" placeholder="$200" />
        </div>
        <div class="input-group">
          <label>Expected return</label>
          <input type="text" placeholder="6%" />
        </div>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('investment-result')">Simulate</button>
        </div>
      </div>
    `,
  },
  'investment-result': {
    title: 'Investment Result Screen',
    subtitle: 'See your simulation outcome.',
    content: `
      <div class="card">
        <h3>Projected Portfolio</h3>
        <p>$18,400 in 12 months with a 6% return.</p>
      </div>
    `,
  },
  'insights-overview': {
    title: 'Insights Overview Screen',
    subtitle: 'A summary of your most important financial insights.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Spending pulse</h3><p>Steady</p></div>
        <div class="card"><h3>Saving rate</h3><p>22%</p></div>
      </div>
    `,
  },
  'trends': {
    title: 'Trends Screen',
    subtitle: 'Daily, weekly, and monthly chart summaries.',
    content: `
      <div class="card">
        <h3>Trend charts</h3>
        <p>Daily spending is stable. Weekly variance is down 8%.</p>
      </div>
    `,
  },
  'weekly-digest': {
    title: 'Weekly Digest Screen',
    subtitle: 'Flashcards with key takeaways.',
    content: `
      <div class="card-list">
        <div class="card"><h3>Flashcard 1</h3><p>You saved more on transport this week.</p></div>
        <div class="card"><h3>Flashcard 2</h3><p>Subscription review suggested.</p></div>
      </div>
    `,
  },
  'export-data': {
    title: 'Export Data Screen',
    subtitle: 'Download your data as CSV or PDF.',
    content: `
      <div class="card">
        <h3>Export</h3>
        <p>Download a copy of your transactions and reports for offline review.</p>
        <div class="quick-actions">
          <button class="button">Export CSV</button>
          <button class="button button-secondary">Export PDF</button>
        </div>
      </div>
    `,
  },
  'settings-menu': {
    title: 'Settings Menu Screen',
    subtitle: 'Access app settings, preferences, and privacy controls.',
    content: `
      <div class="card-list">
        <div class="card"><a href="#profile">Profile</a></div>
        <div class="card"><a href="#privacy-trust">Privacy & Trust</a></div>
        <div class="card"><a href="#permissions-settings">Permissions</a></div>
        <div class="card"><a href="#notification-settings">Notifications</a></div>
        <div class="card"><a href="#language-theme">Language / Theme</a></div>
        <div class="card"><a href="#app-lock">App Lock</a></div>
      </div>
    `,
  },
  'profile': {
    title: 'Profile Screen',
    subtitle: 'Manage your personal details.',
    content: `
      <div class="card">
        <p>Name: Lina Ahmad</p>
        <p>Email: lina@example.com</p>
      </div>
    `,
  },
  'privacy-trust': {
    title: 'Privacy & Trust Center Screen',
    subtitle: 'Control how Budgetly uses your data.',
    content: `
      <div class="card">
        <p>Budgetly stores only anonymized transaction metadata and uses secure encryption for saved settings.</p>
      </div>
    `,
  },
  'permissions-settings': {
    title: 'Permissions Settings Screen',
    subtitle: 'Review granted permissions.',
    content: `
      <div class="card">
        <p>SMS read-only: enabled</p>
        <p>Email read-only: enabled</p>
      </div>
    `,
  },
  'notification-settings': {
    title: 'Notification Settings Screen',
    subtitle: 'Adjust alert preferences.',
    content: `
      <div class="card">
        <label><input type="checkbox" checked /> Risk alerts</label>
        <label><input type="checkbox" checked /> Weekly recap</label>
        <label><input type="checkbox" /> Marketing messages</label>
      </div>
    `,
  },
  'language-theme': {
    title: 'Language / Theme Screen',
    subtitle: 'Set your preferred appearance.',
    content: `
      <div class="card">
        <div class="input-group">
          <label>Language</label>
          <select><option>English</option><option>Arabic</option></select>
        </div>
        <div class="input-group">
          <label>Theme</label>
          <select><option>Dark</option><option>Light</option></select>
        </div>
      </div>
    `,
  },
  'app-lock': {
    title: 'App Lock Settings Screen',
    subtitle: 'Enable biometric security for sensitive access.',
    content: `
      <div class="card">
        <label><input type="checkbox" checked /> Biometric authentication</label>
        <p>Use your fingerprint or face unlock to reopen Budgetly quickly.</p>
      </div>
    `,
  },
  'delete-account': {
    title: 'Delete Account Screen',
    subtitle: 'Permanently remove your Budgetly account.',
    content: `
      <div class="modal-card">
        <p>Deleting your account will erase all saved data and preferences. This action cannot be undone.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('account-deleted')">Delete Account</button>
          <button class="button button-secondary" onclick="navigateTo('settings-menu')">Cancel</button>
        </div>
      </div>
    `,
  },
  'account-deleted': {
    title: 'Account Deleted Confirmation Screen',
    subtitle: 'Your account has been removed.',
    content: `
      <div class="hero-card">
        <h2>Account deleted</h2>
        <p>Thank you for trying Budgetly. You can sign up again anytime.</p>
      </div>
    `,
  },
  'achievements': {
    title: 'Achievements & Streaks Screen',
    subtitle: 'Celebrate your financial milestones.',
    content: `
      <div class="card-list">
        <div class="card"><h3>5-day savings streak</h3><p>Keep it going!</p></div>
        <div class="card"><h3>Budget discipline</h3><p>3 categories under budget</p></div>
      </div>
    `,
  },
  'achievement-unlocked': {
    title: 'Achievement Unlocked Modal',
    subtitle: 'You reached a new milestone!',
    content: `
      <div class="modal-card">
        <h3>Achievement unlocked</h3>
        <p>You saved 10% more than last month. Keep the streak alive.</p>
      </div>
    `,
  },
  'biometric-auth': {
    title: 'Biometric Authentication Prompt',
    subtitle: 'Secure access with your biometric ID.',
    content: `
      <div class="card" style="text-align:center;">
        <h3>Confirm with fingerprint or face ID</h3>
        <div class="quick-actions" style="justify-content:center;"><button class="button">Authenticate</button></div>
      </div>
    `,
  },
  'session-timeout': {
    title: 'Session Timeout Screen',
    subtitle: 'Your session has timed out.',
    content: `
      <div class="hero-card">
        <h2>Session expired</h2>
        <p>Please sign in again to continue using Budgetly safely.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('auth-login')">Re-login</button>
        </div>
      </div>
    `,
  },
  'relogin-required': {
    title: 'Re-login Required Screen',
    subtitle: 'Extra verification is needed.',
    content: `
      <div class="card">
        <p>For security, please enter your credentials again before managing sensitive settings.</p>
        <div class="quick-actions">
          <button class="button" onclick="navigateTo('auth-login')">Go to Login</button>
        </div>
      </div>
    `,
  },
};

function getScreenKey() {
  const hash = window.location.hash.slice(1);
  return hash || 'auth-splash';
}

function renderScreen(key) {
  const screen = screens[key] || screens['auth-splash'];
  const screenArea = document.getElementById('screenArea');
  document.title = `Budgetly · ${screen.title}`;
  screenArea.innerHTML = `
    <section class="screen-header">
      <div>
        <h1>${screen.title}</h1>
        <p>${screen.subtitle}</p>
      </div>
    </section>
    ${screen.content}
  `;
  document.querySelectorAll('.side-menu a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${key}`);
  });
  closeMenuOnMobile();
}

function navigateTo(route) {
  window.location.hash = route;
}

function toggleMic() {
  const status = document.getElementById('micStatus');
  if (!status) return;
  const active = status.dataset.active === 'true';
  status.dataset.active = active ? 'false' : 'true';
  status.textContent = active ? 'Microphone ready.' : 'Recording... speak now.';
  status.style.color = active ? 'var(--muted)' : '#38bdf8';
}

function openMenu() {
  document.getElementById('sideMenu').classList.toggle('open');
}

function closeMenuOnMobile() {
  if (window.innerWidth < 980) {
    document.getElementById('sideMenu').classList.remove('open');
  }
}

window.addEventListener('hashchange', () => renderScreen(getScreenKey()));
window.addEventListener('load', () => {
  document.getElementById('menuToggle').addEventListener('click', openMenu);
  renderScreen(getScreenKey());
});

window.navigateTo = navigateTo;
window.toggleMic = toggleMic;
