<h1 align="center">🚀 Smart Service Portal</h1>
<h3 align="center">
Role-Aware Task Management + Secure RAG Agent + IAM + API Gateway
</h3>

<p align="center">
Enterprise-inspired microservices architecture with AI, IAM and Security.
</p>

<hr/>

<h2>🏗️ Architecture Overview</h2>

<pre>
React Frontend
      │
      ▼
   API Gateway
      │
 ┌───────────────┬───────────────┬───────────────┐
 │ Task Service  │ IAM Service   │ RAG Service   │
 │ Audit Service │ File Service  │ Notification  │
 └───────────────┴───────────────┴───────────────┘
      │
      ▼
     MySQL + File Storage
</pre>

<hr/>

<h2>📌 Core Features</h2>

<h3>1️⃣ Task Management (Assignment Group Enabled)</h3>

<ul>
<li>Create / Update / Delete / Read Tasks</li>
<li>Assignment Group based visibility</li>
<li>Comments & Attachments support</li>
<li>Task history tracking per user or group</li>
<li>Audit logs stored in database</li>
</ul>

<h4>🔍 Audit Trail Structure</h4>

<ul>
<li><b>Who</b> performed the action</li>
<li><b>When</b> it was performed</li>
<li><b>From which role</b></li>
<li><b>On which resource</b></li>
<li><b>Old value → New value</b></li>
</ul>

<p>
This structure supports compliance reporting and secure AI reasoning.
</p>

<hr/>

<h3>2️⃣ Role-Based IAM System</h3>

<table border="1" cellpadding="8">
<tr>
<th>Role</th>
<th>Capabilities</th>
</tr>
<tr>
<td>User</td>
<td>Create tasks, assign to self or group</td>
</tr>
<tr>
<td>Manager</td>
<td>Create assignment groups, manage team tasks</td>
</tr>
<tr>
<td>Admin</td>
<td>Manage users, roles, tasks, audit logs</td>
</tr>
</table>

<br/>

<ul>
<li>RBAC (Role-Based Access Control)</li>
<li>JWT claim propagation</li>
<li>Tenant-level isolation</li>
<li>Permission validation at API level</li>
</ul>

<hr/>

<h3>3️⃣ Secure RAG Agent</h3>

<ul>
<li>Embeds data from DB tables</li>
<li>Embeds task attachments</li>
<li>Role-based document filtering</li>
<li>Tenant isolation</li>
<li>Redaction of sensitive fields before embedding</li>
</ul>

<p><b>Example:</b> Admin audit logs are never embedded for normal users.</p>

<hr/>

<h3>4️⃣ Smart AI Chatbot</h3>

<ul>
<li>Uses RAG service</li>
<li>Answers based on role permissions</li>
<li>Explains audit history</li>
<li>Generates compliance narratives</li>
<li>Retrieves from DB + attachments + logs</li>
</ul>

<hr/>

<h3>5️⃣ Enterprise Security</h3>

<h4>🔐 Authentication</h4>
<ul>
<li>JWT-based authentication</li>
<li>Refresh tokens</li>
<li>Token expiry & revocation</li>
</ul>

<h4>🔒 Password Security</h4>
<ul>
<li>BCrypt hashing</li>
<li>Secure login validation</li>
</ul>

<hr/>

<h3>6️⃣ API Gateway</h3>

<ul>
<li>Central authentication validation</li>
<li>Role propagation via JWT claims</li>
<li>Rate limiting</li>
<li>Request logging</li>
<li>Service routing</li>
</ul>

<hr/>

<h3>7️⃣ Automation (n8n)</h3>

<ul>
<li>Email notifications on task create/update/delete</li>
<li>Triggers on comment updates and attachments</li>
<li>Weekly scheduled job to scan audit logs</li>
<li>Auto-create investigation task if suspicious activity detected</li>
</ul>

<hr/>

<h3>8️⃣ Reporting (Future Enhancement)</h3>

<ul>
<li>Advanced filters</li>
<li>Compliance reports</li>
<li>Usage dashboards</li>
</ul>

<hr/>

<h2>🛠️ Tech Stack</h2>

<h3>Frontend</h3>
<ul>
<li>React</li>
<li>Axios</li>
<li>Role-aware UI rendering</li>
</ul>

<h3>Backend</h3>
<ul>
<li>Spring Boot</li>
<li>Microservices Architecture</li>
<li>REST APIs</li>
<li>Spring Security</li>
<li>JWT</li>
</ul>

<h3>Database</h3>
<ul>
<li>MySQL</li>
</ul>

<h3>File Storage</h3>

<b>Phase 1 (Development)</b>
<ul>
<li>Local filesystem</li>
<li>Metadata stored in DB</li>
</ul>

<b>Phase 2 (Enterprise)</b>
<ul>
<li>S3-compatible object storage (MinIO)</li>
</ul>

<hr/>

<h2>📦 Microservices Breakdown</h2>

<table border="1" cellpadding="8">
<tr>
<th>Service</th>
<th>Responsibility</th>
</tr>
<tr>
<td>IAM Service</td>
<td>User management, authentication, roles</td>
</tr>
<tr>
<td>Task Service</td>
<td>Task CRUD & Assignment groups</td>
</tr>
<tr>
<td>Audit Service</td>
<td>Structured logging</td>
</tr>
<tr>
<td>RAG Service</td>
<td>Embeddings & secure retrieval</td>
</tr>
<tr>
<td>File Service</td>
<td>Attachment handling</td>
</tr>
<tr>
<td>Notification Service</td>
<td>Email & automation triggers</td>
</tr>
<tr>
<td>API Gateway</td>
<td>Routing & centralized security</td>
</tr>
</table>

<hr/>

<h2>🎯 Why This Project Matters</h2>

<ul>
<li>Enterprise-grade architecture</li>
<li>IAM + Backend + AI integration</li>
<li>Security-first design</li>
<li>Microservices communication</li>
<li>Compliance-ready audit structure</li>
</ul>

<hr/>

<h2>🚀 Future Enhancements</h2>

<ul>
<li>Reports and Analytic search</li>
<li>Kafka event streaming</li>
<li>ElasticSearch log indexing</li>
<li>Docker & Kubernetes deployment</li>
<li>OAuth2 / OpenID Connect integration</li>
<li>External IdP (Azure AD / Keycloak)</li>
</ul>

<hr/>

<h2 align="center">👨‍💻 Author</h2>

<p align="center">
<b>Prasad Pulavarthi</b><br/>
Backend Developer | IAM Engineer | Security-Focused System Designer
</p>
