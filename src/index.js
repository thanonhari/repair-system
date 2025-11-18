export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization', // แก้ไข typo: เพิ่ม 'Access-' นำหน้า
    };
    // Handle preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }
    // Serve frontend HTML at root
    if (url.pathname === '/') {
      const htmlContent = `<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ระบบแจ้งซ่อมคอมพิวเตอร์ - Repair System</title>
    <style>
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            margin: 0; 
            padding: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            min-height: 100vh;
        }
        .container { 
            max-width: 1000px; 
            margin: 0 auto; 
            background: white; 
            padding: 40px; 
            border-radius: 15px; 
            color: #333;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            margin-top: 50px;
            margin-bottom: 50px;
        }
        h1 { 
            color: #2d3748; 
            text-align: center; 
            margin-bottom: 10px;
            font-size: 2.5em;
        }
        .subtitle {
            text-align: center;
            color: #718096;
            margin-bottom: 40px;
            font-size: 1.2em;
        }
        .status { 
            background: #48bb78; 
            color: white; 
            padding: 15px; 
            border-radius: 8px; 
            text-align: center;
            margin: 30px 0;
            font-size: 1.1em;
        }
        .api-links { 
            display: grid; 
            grid-template-columns: 1fr 1fr; 
            gap: 15px; 
            margin: 30px 0;
        }
        .api-link { 
            background: #4299e1; 
            color: white; 
            padding: 20px; 
            text-align: center; 
            text-decoration: none; 
            border-radius: 8px;
            transition: all 0.3s ease;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        .api-link:hover { 
            background: #3182ce; 
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .login-section {
            text-align: center;
            margin: 40px 0;
            padding: 30px;
            background: #f7fafc;
            border-radius: 10px;
            border: 2px dashed #cbd5e0;
        }
        .line-login-btn {
            background: #06C755;
            color: white;
            padding: 15px 30px;
            text-decoration: none;
            border-radius: 25px;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            font-weight: bold;
            font-size: 1.1em;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(6, 199, 85, 0.3);
        }
        .line-login-btn:hover {
            background: #05a944;
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(6, 199, 85, 0.4);
        }
        .next-steps { 
            background: #edf2f7; 
            padding: 30px; 
            border-radius: 10px; 
            margin-top: 40px;
            border-left: 4px solid #4299e1;
        }
        .next-steps h3 {
            color: #2d3748;
            margin-top: 0;
        }
        .next-steps ol {
            color: #4a5568;
            line-height: 1.8;
        }
        .system-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 30px 0;
        }
        .info-card {
            background: #f7fafc;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #4299e1;
        }
        .info-card h4 {
            margin: 0 0 10px 0;
            color: #2d3748;
        }
        .info-card p {
            margin: 0;
            color: #718096;
        }
        @media (max-width: 768px) {
            .container {
                margin: 20px;
                padding: 20px;
            }
            .api-links {
                grid-template-columns: 1fr;
            }
            .system-info {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 ระบบแจ้งซ่อมคอมพิวเตอร์</h1>
        <div class="subtitle">มหาวิทยาลัยราชภัฎ - สำนักวิทยบริการและเทคโนโลยีสารสนเทศ</div>
        <div class="status">
            <strong>✅ ระบบ Backend พร้อมใช้งานแล้ว!</strong>
        </div>
        <div class="system-info">
            <div class="info-card">
                <h4>📊 สถานะระบบ</h4>
                <p>Cloudflare Worker: <strong>พร้อมใช้งาน</strong></p>
                <p>Database: <strong>เชื่อมต่อสำเร็จ</strong></p>
                <p>API Endpoints: <strong>ทำงานปกติ</strong></p>
            </div>
            <div class="info-card">
                <h4>👥 ข้อมูลระบบ</h4>
                <p>ผู้ใช้: <strong>12 คน</strong></p>
                <p>งานซ่อม: <strong>3 รายการ</strong></p>
                <p>ช่างเทคนิค: <strong>4 คน</strong></p>
            </div>
        </div>
        <div class="login-section">
            <h3>🔐 เข้าสู่ระบบด้วย LINE</h3>
            <p>สำหรับพนักงานและช่างเทคนิค</p>
            <a href="/api/auth/line" class="line-login-btn">
                <img src="https://scdn.line-apps.com/n/line_add_friends/btn/th.png" alt="LINE" style="height: 24px;">
                Login ด้วย LINE
            </a>
            <div style="text-align: center; margin: 20px 0;">
  <a href="/repair" style="background: #f59e0b; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; font-weight: bold; transition: all 0.3s;">
    <i class="fas fa-tools mr-2"></i> แจ้งซ่อมคอมพิวเตอร์
  </a>
</div>
        </div>
        <div class="api-links">
            <a href="/health" class="api-link">🧪 Health Check</a>
            <a href="/api/test" class="api-link">🗄️ Database Test</a>
            <a href="/api/tickets" class="api-link">📋 List Tickets</a>
            <a href="/api/users" class="api-link">👥 List Users</a>
        </div>
        <div class="next-steps">
            <h3>📋 ขั้นตอนการพัฒนาต่อไป:</h3>
            <ol>
                <li><strong>ตั้งค่า Line Login</strong> - สำหรับการล็อกอินผู้ใช้และช่างเทคนิค</li>
                <li><strong>Migrate ข้อมูล</strong> - นำข้อมูลจาก CSV เข้าสู่ระบบ</li>
                <li><strong>พัฒนาระบบ Frontend</strong> - ใช้ HTML Template ที่มีอยู่แล้ว</li>
                <li><strong>เพิ่มฟีเจอร์การแจ้งซ่อม</strong> - ฟอร์มและ workflow แบบ Multi-step</li>
                <li><strong>ระบบจัดการสำหรับช่าง</strong> - รับงานและอัปเดตสถานะ</li>
                <li><strong>ระบบแจ้งเตือน</strong> - Telegram, Email, Line Notify</li>
            </ol>
        </div>
        <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #718096;">
            <p><strong>พัฒนาโดย: Thanon | ติดต่อ: thanonhari@gmail.com</strong></p>
            <p>งานติดตั้งและซ่อมบำรุง สำนักวิทยบริการและเทคโนโลยีสารสนเทศ</p>
            <p>© 2024 มหาวิทยาลัยราชภัฎ - ระบบสารสนเทศเพื่อการแจ้งซ่อมคอมพิวเตอร์</p>
        </div>
    </div>
    <script>
        // Simple frontend functionality
        document.addEventListener('DOMContentLoaded', function() {
            // Add loading states to links
            const links = document.querySelectorAll('.api-link');
            links.forEach(link => {
                link.addEventListener('click', function(e) {
                    if (!this.href.includes('/api/')) return;
                    e.preventDefault();
                    const originalText = this.innerHTML;
                    this.innerHTML = '⏳ กำลังโหลด...';
                    fetch(this.href)
                        .then(response => response.json ? response.json() : response.text())
                        .then(data => {
                            alert('Response: ' + JSON.stringify(data, null, 2));
                            this.innerHTML = originalText;
                        })
                        .catch(error => {
                            alert('Error: ' + error);
                            this.innerHTML = originalText;
                        });
                });
            });
        });
    </script>
</body>
</html>`;
      return new Response(htmlContent, {
        headers: { 
          'Content-Type': 'text/html; charset=utf-8',
          ...corsHeaders 
        }
      });
    }
    // Health check
    if (url.pathname === '/health') {
      return new Response('🟢 Repair System API is running!', {
        headers: { ...corsHeaders, 'Content-Type': 'text/plain' }
      });
    }
    // Line Login - Start authentication
    if (url.pathname === '/api/auth/line' && request.method === 'GET') {
      // ตรวจสอบว่ามีค่า LINE_CHANNEL_ID หรือไม่
      if (!env.LINE_CHANNEL_ID) {
        return new Response('❌ Missing LINE_CHANNEL_ID in environment variables', { 
          status: 500,
          headers: { 'Content-Type': 'text/plain' }
        });
      }
      if (!env.LINE_CHANNEL_SECRET) {
        return new Response('❌ Missing LINE_CHANNEL_SECRET in environment variables', { 
          status: 500,
          headers: { 'Content-Type': 'text/plain' }
        });
      }
      const lineAuthUrl = new URL('https://access.line.me/oauth2/v2.1/authorize');
      lineAuthUrl.searchParams.set('response_type', 'code');
      lineAuthUrl.searchParams.set('client_id', env.LINE_CHANNEL_ID);
      lineAuthUrl.searchParams.set('redirect_uri', `${url.origin}/api/auth/callback`); // ใช้ origin ของ request ปัจจุบัน
      lineAuthUrl.searchParams.set('state', 'login_' + Date.now());
      lineAuthUrl.searchParams.set('scope', 'profile openid email');
      lineAuthUrl.searchParams.set('bot_prompt', 'aggressive');
      return Response.redirect(lineAuthUrl.toString(), 302);
    }
    // Line Login Callback
    if (url.pathname === '/api/auth/callback' && request.method === 'GET') {
      const code = url.searchParams.get('code');
      if (!code) {
        return new Response('❌ Missing authorization code', { 
          status: 400,
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
      }
      try {
        // ตรวจสอบว่ามีค่าที่จำเป็นหรือไม่
        if (!env.LINE_CHANNEL_ID || !env.LINE_CHANNEL_SECRET) {
          throw new Error("LINE channel credentials not configured");
        }
        // Exchange code for access token
        const tokenResponse = await fetch('https://api.line.me/oauth2/v2.1/token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            grant_type: 'authorization_code',
            code: code,
            redirect_uri: `${url.origin}/api/auth/callback`, // ใช้ origin ของ request ปัจจุบัน
            client_id: env.LINE_CHANNEL_ID,
            client_secret: env.LINE_CHANNEL_SECRET,
          }),
        });
        const tokenData = await tokenResponse.json();
        if (!tokenResponse.ok) {
          console.error("LINE Token API Error:", tokenData); // บันทึก log สำหรับ debug
          throw new Error(`Line API Error: ${tokenData.error || 'Unknown error'} - ${tokenData.error_description || 'No description'}`);
        }
        // Get user profile from Line
        const profileResponse = await fetch('https://api.line.me/v2/profile', {
          headers: {
            'Authorization': `Bearer ${tokenData.access_token}`,
          },
        });
        const profile = await profileResponse.json();
        if (!profileResponse.ok) {
          console.error("LINE Profile API Error:", profile); // บันทึก log สำหรับ debug
          throw new Error(`Line Profile Error: ${profile.message || 'Failed to get profile'}`);
        }
        // Check if user exists in database
        let user = await env.DB.prepare(`
          SELECT * FROM users WHERE line_user_id = ?
        `).bind(profile.userId).first();
        // If user doesn't exist, create temporary user
        if (!user) {
          const newUuid = crypto.randomUUID();
          await env.DB.prepare(`
            INSERT INTO users (uuid, line_user_id, line_display_name, line_picture_url, full_name, email, position, department, location, phone, role)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).bind(
            newUuid,
            profile.userId,
            profile.displayName,
            profile.pictureUrl || '',
            profile.displayName,
            profile.userId + '@line.user',
            'พนักงาน',
            'หน่วยงานไม่ระบุ',
            'สถานที่ไม่ระบุ',
            '0000',
            'User'
          ).run();
          user = await env.DB.prepare(`
            SELECT * FROM users WHERE line_user_id = ?
          `).bind(profile.userId).first();
        }
        // Create simple session token (ใช้ base64 ง่าย ๆ เป็นตัวอย่าง - ไม่ปลอดภัยจริง)
        // คำเตือน: วิธีนี้ไม่ปลอดภัย ควรใช้ JWT หรือวิธีอื่นที่ปลอดภัยกว่า
        const sessionData = {
          userId: user.uuid,
          userName: user.full_name,
          userRole: user.role,
          expires: Date.now() + (24 * 60 * 60 * 1000) // หมดอายุใน 24 ชั่วโมง
        };
        const sessionToken = btoa(JSON.stringify(sessionData));
        // Success page
        const successHtml = `<!DOCTYPE html>
<html>
<head>
    <title>Login สำเร็จ - ระบบแจ้งซ่อม</title>
    <style>
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            margin: 0; 
            padding: 40px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container { 
            background: white; 
            padding: 40px; 
            border-radius: 15px; 
            color: #333;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            text-align: center;
            max-width: 500px;
        }
        .success-icon {
            font-size: 4em;
            color: #48bb78;
            margin-bottom: 20px;
        }
        .user-info {
            background: #f7fafc;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: left;
        }
        .btn {
            background: #4299e1;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            display: inline-block;
            margin: 10px;
            transition: background 0.3s;
        }
        .btn:hover {
            background: #3182ce;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="success-icon">✅</div>
        <h1>Login สำเร็จ!</h1>
        <div class="user-info">
            <p><strong>ชื่อ:</strong> ${user.full_name}</p>
            <p><strong>ตำแหน่ง:</strong> ${user.role}</p>
            <p><strong>หน่วยงาน:</strong> ${user.department}</p>
            <p><strong>อีเมล:</strong> ${user.email}</p>
        </div>
        <p>ตอนนี้คุณสามารถใช้ระบบแจ้งซ่อมได้แล้ว</p>
        <div>
            <a href="/" class="btn">🏠 ไปยังหน้าหลัก</a>
            <a href="/api/tickets" class="btn">📋 ดูรายการซ่อม</a>
        </div>
    </div>
</body>
</html>`;
        return new Response(successHtml, {
          headers: { 
            'Content-Type': 'text/html; charset=utf-8',
            'Set-Cookie': `session=${sessionToken}; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=86400` // แก้ไข SameSite เป็น None และยืนยัน Secure
          }
        });
      } catch (error) {
        console.error("Login Error:", error); // บันทึก log สำหรับ debug
        const errorHtml = `<!DOCTYPE html>
<html>
<head>
    <title>Login Error</title>
    <style>
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            margin: 0; 
            padding: 40px;
            background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
            color: white;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container { 
            background: white; 
            padding: 40px; 
            border-radius: 15px; 
            color: #333;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            text-align: center;
            max-width: 500px;
        }
        .error-icon {
            font-size: 4em;
            color: #e53e3e;
            margin-bottom: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="error-icon">❌</div>
        <h1>Login ไม่สำเร็จ</h1>
        <p>เกิดข้อผิดพลาด: ${error.message}</p>
        <a href="/" class="btn">กลับสู่หน้าหลัก</a>
    </div>
</body>
</html>`;
        return new Response(errorHtml, {
          status: 500,
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
      }
    }
    // Import data page
    if (url.pathname === '/import') {
      const importHtml = `<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Import Data - ระบบแจ้งซ่อม</title>
    <style>
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            margin: 0; 
            padding: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            min-height: 100vh;
        }
        .container { 
            max-width: 1200px; 
            margin: 0 auto; 
            background: white; 
            padding: 40px; 
            border-radius: 15px; 
            color: #333;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            margin-top: 50px;
            margin-bottom: 50px;
        }
        h1 { 
            color: #2d3748; 
            text-align: center; 
            margin-bottom: 40px;
        }
        .import-section {
            background: #f7fafc;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
            border-left: 4px solid #4299e1;
        }
        .import-section h3 {
            margin-top: 0;
            color: #2d3748;
        }
        textarea {
            width: 100%;
            height: 200px;
            padding: 15px;
            border: 2px solid #cbd5e0;
            border-radius: 8px;
            font-family: monospace;
            font-size: 14px;
            resize: vertical;
        }
        .btn {
            background: #4299e1;
            color: white;
            padding: 12px 24px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 16px;
            margin: 10px 5px;
            transition: background 0.3s;
        }
        .btn:hover {
            background: #3182ce;
        }
        .btn-success {
            background: #48bb78;
        }
        .btn-success:hover {
            background: #38a169;
        }
        .btn-danger {
            background: #e53e3e;
        }
        .btn-danger:hover {
            background: #c53030;
        }
        .result {
            padding: 15px;
            border-radius: 6px;
            margin-top: 15px;
            display: none;
        }
        .success {
            background: #c6f6d5;
            color: #22543d;
            border: 1px solid #9ae6b4;
        }
        .error {
            background: #fed7d7;
            color: #742a2a;
            border: 1px solid #feb2b2;
        }
        .instructions {
            background: #fffaf0;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #ed8936;
            margin-bottom: 20px;
        }
        .tab {
            display: inline-block;
            padding: 10px 20px;
            background: #e2e8f0;
            border-radius: 6px 6px 0 0;
            cursor: pointer;
            margin-right: 5px;
        }
        .tab.active {
            background: #4299e1;
            color: white;
        }
        .tab-content {
            display: none;
        }
        .tab-content.active {
            display: block;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📥 Import ข้อมูลสู่ระบบแจ้งซ่อม</h1>
        <div class="instructions">
            <h3>📋 คำแนะนำการใช้งาน:</h3>
            <ol>
                <li>เปิดไฟล์ CSV ด้วย Excel หรือ Text Editor</li>
                <li>คัดลอกข้อมูลทั้งหมด (รวมหัวคอลัมน์)</li>
                <li>วางในช่อง textarea ด้านล่าง</li>
                <li>กดปุ่ม "Convert to JSON" เพื่อตรวจสอบข้อมูล</li>
                <li>กดปุ่ม "Import Data" เพื่อนำเข้าข้อมูล</li>
            </ol>
        </div>
        <div class="tabs">
            <div class="tab active" onclick="showTab('users')">👥 Users</div>
            <div class="tab" onclick="showTab('tickets')">📋 Tickets</div>
            <div class="tab" onclick="showTab('evaluations')">⭐ Evaluations</div>
        </div>
        <!-- Users Tab -->
        <div id="users-tab" class="tab-content active">
            <div class="import-section">
                <h3>👥 Import ข้อมูลผู้ใช้ (Users)</h3>
                <p>คัดลอกข้อมูลจากไฟล์ Users.csv แล้ววางด้านล่าง:</p>
                <textarea id="users-csv" placeholder="วางข้อมูล CSV ที่นี่..."></textarea>
                <div>
                    <button class="btn" onclick="convertUsersCSV()">🔄 Convert to JSON</button>
                    <button class="btn btn-success" onclick="importUsers()">📥 Import Users Data</button>
                </div>
                <div id="users-result" class="result"></div>
            </div>
        </div>
        <!-- Tickets Tab -->
        <div id="tickets-tab" class="tab-content">
            <div class="import-section">
                <h3>📋 Import ข้อมูลงานซ่อม (Tickets)</h3>
                <p>คัดลอกข้อมูลจากไฟล์ fixdata.csv แล้ววางด้านล่าง:</p>
                <textarea id="tickets-csv" placeholder="วางข้อมูล CSV ที่นี่..."></textarea>
                <div>
                    <button class="btn" onclick="convertTicketsCSV()">🔄 Convert to JSON</button>
                    <button class="btn btn-success" onclick="importTickets()">📥 Import Tickets Data</button>
                </div>
                <div id="tickets-result" class="result"></div>
            </div>
        </div>
        <!-- Evaluations Tab -->
        <div id="evaluations-tab" class="tab-content">
            <div class="import-section">
                <h3>⭐ Import ข้อมูลการประเมิน (Evaluations)</h3>
                <p>คัดลอกข้อมูลจากไฟล์ Evaluations.csv แล้ววางด้านล่าง:</p>
                <textarea id="evaluations-csv" placeholder="วางข้อมูล CSV ที่นี่..."></textarea>
                <div>
                    <button class="btn" onclick="convertEvaluationsCSV()">🔄 Convert to JSON</button>
                    <button class="btn btn-success" onclick="importEvaluations()">📥 Import Evaluations Data</button>
                </div>
                <div id="evaluations-result" class="result"></div>
            </div>
        </div>
        <div style="text-align: center; margin-top: 40px;">
            <a href="/" class="btn">🏠 กลับสู่หน้าหลัก</a>
            <button class="btn btn-danger" onclick="clearAllData()">🗑️ ล้างข้อมูลทั้งหมด (อันตราย!)</button>
        </div>
    </div>
    <script>
        // Tab navigation
        function showTab(tabName) {
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            document.querySelectorAll('.tab').forEach(tab => {
                tab.classList.remove('active');
            });
            // Show selected tab
            document.getElementById(tabName + '-tab').classList.add('active');
            event.target.classList.add('active');
        }
        // CSV to JSON conversion functions
        function csvToJSON(csvText) {
            const lines = csvText.trim().split('
');
            const headers = lines[0].split(',').map(h => h.trim());
            return lines.slice(1).map(line => {
                const values = line.split(',').map(v => v.trim());
                const obj = {};
                headers.forEach((header, index) => {
                    obj[header] = values[index] || '';
                });
                return obj;
            });
        }
        function convertUsersCSV() {
            const csvText = document.getElementById('users-csv').value;
            try {
                const jsonData = csvToJSON(csvText);
                document.getElementById('users-result').innerHTML = 
                    '<strong>✅ Converted to JSON:</strong><br><pre>' + JSON.stringify(jsonData, null, 2) + '</pre>';
                document.getElementById('users-result').className = 'result success';
                document.getElementById('users-result').style.display = 'block';
                // Store for import
                window.usersData = jsonData;
            } catch (error) {
                document.getElementById('users-result').innerHTML = '❌ Error: ' + error.message;
                document.getElementById('users-result').className = 'result error';
                document.getElementById('users-result').style.display = 'block';
            }
        }
        function convertTicketsCSV() {
            const csvText = document.getElementById('tickets-csv').value;
            try {
                const jsonData = csvToJSON(csvText);
                document.getElementById('tickets-result').innerHTML = 
                    '<strong>✅ Converted to JSON:</strong><br><pre>' + JSON.stringify(jsonData, null, 2) + '</pre>';
                document.getElementById('tickets-result').className = 'result success';
                document.getElementById('tickets-result').style.display = 'block';
                // Store for import
                window.ticketsData = jsonData;
            } catch (error) {
                document.getElementById('tickets-result').innerHTML = '❌ Error: ' + error.message;
                document.getElementById('tickets-result').className = 'result error';
                document.getElementById('tickets-result').style.display = 'block';
            }
        }
        function convertEvaluationsCSV() {
            const csvText = document.getElementById('evaluations-csv').value;
            try {
                const jsonData = csvToJSON(csvText);
                document.getElementById('evaluations-result').innerHTML = 
                    '<strong>✅ Converted to JSON:</strong><br><pre>' + JSON.stringify(jsonData, null, 2) + '</pre>';
                document.getElementById('evaluations-result').className = 'result success';
                document.getElementById('evaluations-result').style.display = 'block';
                // Store for import
                window.evaluationsData = jsonData;
            } catch (error) {
                document.getElementById('evaluations-result').innerHTML = '❌ Error: ' + error.message;
                document.getElementById('evaluations-result').className = 'result error';
                document.getElementById('evaluations-result').style.display = 'block';
            }
        }
        // Import functions
        async function importUsers() {
            if (!window.usersData) {
                alert('Please convert CSV to JSON first');
                return;
            }
            try {
                const response = await fetch('/api/import/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({  window.usersData })
                });
                const result = await response.json();
                document.getElementById('users-result').innerHTML = 
                    '<strong>📊 Import Result:</strong><br>' + result.message;
                document.getElementById('users-result').className = 'result ' + (result.success ? 'success' : 'error');
                document.getElementById('users-result').style.display = 'block';
            } catch (error) {
                document.getElementById('users-result').innerHTML = '❌ Import Error: ' + error.message;
                document.getElementById('users-result').className = 'result error';
                document.getElementById('users-result').style.display = 'block';
            }
        }
        async function importTickets() {
            if (!window.ticketsData) {
                alert('Please convert CSV to JSON first');
                return;
            }
            try {
                const response = await fetch('/api/import/tickets', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({  window.ticketsData })
                });
                const result = await response.json();
                document.getElementById('tickets-result').innerHTML = 
                    '<strong>📊 Import Result:</strong><br>' + result.message;
                document.getElementById('tickets-result').className = 'result ' + (result.success ? 'success' : 'error');
                document.getElementById('tickets-result').style.display = 'block';
            } catch (error) {
                document.getElementById('tickets-result').innerHTML = '❌ Import Error: ' + error.message;
                document.getElementById('tickets-result').className = 'result error';
                document.getElementById('tickets-result').style.display = 'block';
            }
        }
        async function importEvaluations() {
            if (!window.evaluationsData) {
                alert('Please convert CSV to JSON first');
                return;
            }
            try {
                const response = await fetch('/api/import/evaluations', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({  window.evaluationsData })
                });
                const result = await response.json();
                document.getElementById('evaluations-result').innerHTML = 
                    '<strong>📊 Import Result:</strong><br>' + result.message;
                document.getElementById('evaluations-result').className = 'result ' + (result.success ? 'success' : 'error');
                document.getElementById('evaluations-result').style.display = 'block';
            } catch (error) {
                document.getElementById('evaluations-result').innerHTML = '❌ Import Error: ' + error.message;
                document.getElementById('evaluations-result').className = 'result error';
                document.getElementById('evaluations-result').style.display = 'block';
            }
        }
        // Clear all data (dangerous!)
        async function clearAllData() {
            if (!confirm('⚠️ คุณแน่ใจหรือไม่? การล้างข้อมูลทั้งหมดไม่สามารถกู้คืนได้!')) {
                return;
            }
            try {
                const response = await fetch('/api/clear-all', {
                    method: 'POST'
                });
                const result = await response.json();
                alert(result.message);
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    </script>
</body>
</html>`;
      return new Response(importHtml, {
        headers: { 
          'Content-Type': 'text/html; charset=utf-8',
          ...corsHeaders 
        }
      });
    }
    // Repair Form Page - Complete Multi-step Form
    if (url.pathname === '/repair') {
      const repairHtml = `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ระบบสารสนเทศเพื่อการแจ้งซ่อมคอมพิวเตอร์</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <style>
    .bg-primary { background-color: #2563eb; }
    .btn-primary { background-color: #2563eb; color: white; }
    .btn-primary:hover { background-color: #1d4ed8; }
    .btn-secondary { background-color: #6b7280; color: white; }
    .btn-secondary:hover { background-color: #4b5563; }
    .input-field { 
      border: 1px solid #d1d5db; 
      padding: 0.75rem; 
      border-radius: 0.375rem; 
      width: 100%;
    }
    .input-field:focus { 
      outline: none; 
      ring: 2px solid #2563eb; 
      border-color: #2563eb;
    }
    .input-with-icon { position: relative; }
    .input-icon { 
      position: absolute; 
      left: 0.75rem; 
      top: 50%; 
      transform: translateY(-50%); 
      color: #6b7280;
    }
    .input-with-icon input { padding-left: 2.5rem; }
    .form-section { 
      background: white; 
      padding: 2rem; 
      border-radius: 0.5rem; 
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      margin-bottom: 1.5rem;
    }
    .section-title { 
      color: #1f2937; 
      margin-bottom: 1.5rem; 
      border-bottom: 2px solid #e5e7eb; 
      padding-bottom: 0.5rem;
    }
    .steps { display: flex; justify-content: space-between; margin-bottom: 2rem; }
    .step { 
      flex: 1; 
      text-align: center; 
      padding: 1rem; 
      position: relative;
      opacity: 0.5;
    }
    .step.active { opacity: 1; }
    .step.active .step-icon { background: #2563eb; color: white; }
    .step-icon { 
      width: 3rem; 
      height: 3rem; 
      border-radius: 50%; 
      background: #e5e7eb; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      margin: 0 auto 0.5rem;
    }
    .step-text { font-weight: 600; }
    .btn { 
      padding: 0.75rem 1.5rem; 
      border-radius: 0.375rem; 
      font-weight: 600; 
      cursor: pointer; 
      border: none;
      transition: all 0.3s;
    }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .file-upload { 
      border: 2px dashed #d1d5db; 
      padding: 2rem; 
      text-align: center; 
      border-radius: 0.5rem;
      cursor: pointer;
    }
    .file-upload:hover { border-color: #2563eb; }
    .hidden { display: none; }
    .university-logo { width: 80px; height: 80px; margin: 0 auto 1rem; }
  </style>
</head>
<body class="bg-gray-100">
  <div class="container mx-auto max-w-4xl py-8">
    <!-- Header -->
    <div class="text-center mb-8">
      <div class="university-logo">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 1L1 6L12 11L23 6L12 1Z" fill="#2c7744" />
          <path d="M19 9V14.5C19 17 16 19 12 19C8 19 5 17 5 14.5V9" stroke="#2c7744" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M12 22C10.9 22 10 21.1 10 20V16H14V20C14 21.1 13.1 22 12 22Z" fill="#f9e076" />
        </svg>
      </div>
      <h1 class="text-2xl font-bold text-gray-800 mb-1">มหาวิทยาลัยราชภัฎ</h1>
      <p class="text-gray-600">โปรแกรมระบบแจ้งซ่อม โดย งานติดตั้งและซ่อมบำรุง</p>
    </div>
    <!-- Progress Steps -->
    <div class="steps">
      <div class="step active" id="step1-indicator">
        <div class="step-icon"><i class="fas fa-user"></i></div>
        <div class="step-text">ข้อมูลผู้แจ้ง</div>
      </div>
      <div class="step" id="step2-indicator">
        <div class="step-icon"><i class="fas fa-tools"></i></div>
        <div class="step-text">รายละเอียดการซ่อม</div>
      </div>
      <div class="step" id="step3-indicator">
        <div class="step-icon"><i class="fas fa-check"></i></div>
        <div class="step-text">ยืนยันข้อมูล</div>
      </div>
    </div>
    <form id="repairForm">
      <!-- Hidden Fields -->
      <input type="hidden" id="userUuid" name="userUuid" value="temp" />
      <!-- Step 1: User Information -->
      <div id="step1" class="form-section">
        <h2 class="text-xl font-semibold section-title">
          <i class="fas fa-user-circle mr-2"></i>ข้อมูลผู้แจ้ง
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label for="fullName" class="block text-gray-700 font-medium mb-2">ชื่อผู้แจ้ง <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-user input-icon"></i>
              <input type="text" id="fullName" name="fullName" class="input-field" placeholder="ชื่อ-นามสกุล" required />
            </div>
          </div>
          <div>
            <label for="email" class="block text-gray-700 font-medium mb-2">อีเมล <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-envelope input-icon"></i>
              <input type="email" id="email" name="email" class="input-field" placeholder="example@email.com" required />
            </div>
          </div>
          <div>
            <label for="position" class="block text-gray-700 font-medium mb-2">ตำแหน่ง <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-id-badge input-icon"></i>
              <input type="text" id="position" name="position" class="input-field" placeholder="ตำแหน่งงาน" required />
            </div>
          </div>
          <div>
            <label for="department" class="block text-gray-700 font-medium mb-2">หน่วยงาน <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-building input-icon"></i>
              <input type="text" id="department" name="department" class="input-field" placeholder="หน่วยงาน" required />
            </div>
          </div>
          <div>
            <label for="location" class="block text-gray-700 font-medium mb-2">สถานที่ตั้ง <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-map-marker-alt input-icon"></i>
              <input type="text" id="location" name="location" class="input-field" placeholder="สถานที่ตั้ง" required />
            </div>
          </div>
          <div>
            <label for="phone" class="block text-gray-700 font-medium mb-2">เบอร์โทรภายใน <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-phone-alt input-icon"></i>
              <input type="text" id="phone" name="phone" class="input-field" placeholder="1234" maxlength="4" required />
            </div>
          </div>
        </div>
        <div class="flex justify-between mt-6">
          <button type="button" class="btn btn-secondary" onclick="window.location.href='/'">
            <i class="fas fa-times mr-2"></i> ยกเลิก
          </button>
          <button type="button" class="btn btn-primary" onclick="nextStep(2)">
            ถัดไป <i class="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
      <!-- Step 2: Repair Details -->
      <div id="step2" class="form-section hidden">
        <h2 class="text-xl font-semibold section-title">
          <i class="fas fa-tools mr-2"></i>รายละเอียดการแจ้งซ่อม
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label for="reportDate" class="block text-gray-700 font-medium mb-2">วันที่แจ้ง <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-calendar-alt input-icon"></i>
              <input type="date" id="reportDate" name="reportDate" class="input-field" required />
            </div>
          </div>
          <div>
            <label for="reportTime" class="block text-gray-700 font-medium mb-2">เวลาที่แจ้ง <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-clock input-icon"></i>
              <input type="time" id="reportTime" name="reportTime" class="input-field" required />
            </div>
          </div>
          <div>
            <label for="assetName" class="block text-gray-700 font-medium mb-2">ชื่อครุภัณฑ์ <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-desktop input-icon"></i>
              <input type="text" id="assetName" name="assetName" class="input-field" placeholder="คอมพิวเตอร์, โน้ตบุ๊ค, ฯลฯ" required />
            </div>
          </div>
          <div>
            <label for="assetNumber" class="block text-gray-700 font-medium mb-2">หมายเลขครุภัณฑ์ <span class="text-red-500">*</span></label>
            <div class="input-with-icon">
              <i class="fas fa-barcode input-icon"></i>
              <input type="text" id="assetNumber" name="assetNumber" class="input-field" placeholder="123.4567.89/2565" required />
            </div>
          </div>
        </div>
        <div class="mb-6">
          <label for="issueDescription" class="block text-gray-700 font-medium mb-2">ลักษณะอาการเสีย <span class="text-red-500">*</span></label>
          <div class="input-with-icon">
            <i class="fas fa-exclamation-circle input-icon" style="top: 15px"></i>
            <textarea id="issueDescription" name="issueDescription" rows="4" class="input-field" placeholder="อธิบายอาการเสียโดยละเอียด..." required></textarea>
          </div>
        </div>
        <div class="flex justify-between mt-6">
          <button type="button" class="btn btn-secondary" onclick="prevStep(1)">
            <i class="fas fa-arrow-left mr-2"></i> ย้อนกลับ
          </button>
          <button type="button" class="btn btn-primary" onclick="nextStep(3)">
            ถัดไป <i class="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
      <!-- Step 3: Confirmation -->
      <div id="step3" class="form-section hidden">
        <h2 class="text-xl font-semibold section-title">
          <i class="fas fa-check-circle mr-2"></i>ยืนยันข้อมูลการแจ้งซ่อม
        </h2>
        <div class="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div><strong>ชื่อผู้แจ้ง:</strong> <span id="confirm-fullName"></span></div>
            <div><strong>อีเมล:</strong> <span id="confirm-email"></span></div>
            <div><strong>ตำแหน่ง:</strong> <span id="confirm-position"></span></div>
            <div><strong>หน่วยงาน:</strong> <span id="confirm-department"></span></div>
            <div><strong>สถานที่ตั้ง:</strong> <span id="confirm-location"></span></div>
            <div><strong>เบอร์โทร:</strong> <span id="confirm-phone"></span></div>
            <div><strong>วันที่แจ้ง:</strong> <span id="confirm-reportDate"></span></div>
            <div><strong>เวลาที่แจ้ง:</strong> <span id="confirm-reportTime"></span></div>
            <div><strong>ชื่อครุภัณฑ์:</strong> <span id="confirm-assetName"></span></div>
            <div><strong>หมายเลขครุภัณฑ์:</strong> <span id="confirm-assetNumber"></span></div>
          </div>
          <div>
            <strong>ลักษณะอาการเสีย:</strong>
            <p id="confirm-issueDescription" class="mt-2 p-3 bg-white rounded border"></p>
          </div>
        </div>
        <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
          <div class="flex">
            <div class="flex-shrink-0">
              <i class="fas fa-exclamation-triangle text-yellow-400"></i>
            </div>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-yellow-800">หมายเหตุ เงื่อนไขการซ่อม</h3>
              <div class="mt-2 text-sm text-yellow-700">
                <ul class="list-disc pl-5 space-y-1">
                  <li>กรุณาสำรองข้อมูลก่อนนำเครื่องส่งซ่อม</li>
                  <li>กรุณาตรวจสอบอุปกรณ์ต่างๆ ก่อนนำเครื่องส่งซ่อม</li>
                  <li>ติดตั้งเฉพาะโปรแกรมที่ถูกลิขสิทธิ์เท่านั้น</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="flex items-center mb-6">
          <input type="checkbox" id="termsAgree" name="termsAgree" class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" required />
          <label for="termsAgree" class="ml-2 block text-sm text-gray-900">
            ข้าพเจ้ารับทราบและยอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว
          </label>
        </div>
        <div class="flex justify-between">
          <button type="button" class="btn btn-secondary" onclick="prevStep(2)">
            <i class="fas fa-arrow-left mr-2"></i> ย้อนกลับ
          </button>
          <button type="submit" class="btn btn-primary">
            <i class="fas fa-paper-plane mr-2"></i> ส่งข้อมูลแจ้งซ่อม
          </button>
        </div>
      </div>
    </form>
    <!-- Success Message -->
    <div id="successMessage" class="form-section hidden text-center">
      <div class="text-green-500 text-6xl mb-4">
        <i class="fas fa-check-circle"></i>
      </div>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">ส่งข้อมูลแจ้งซ่อมสำเร็จ!</h2>
      <p class="text-gray-600 mb-4">รหัสใบแจ้งซ่อม: <span id="success-ticketId" class="font-bold text-lg"></span></p>
      <p class="text-gray-500 mb-6">เจ้าหน้าที่จะติดต่อกลับไปในเร็วๆ นี้</p>
      <div class="flex justify-center space-x-4">
        <button class="btn btn-primary" onclick="window.location.href='/'">
          <i class="fas fa-home mr-2"></i> กลับสู่หน้าหลัก
        </button>
        <button class="btn btn-secondary" onclick="window.location.href='/repair'">
          <i class="fas fa-plus mr-2"></i> แจ้งซ่อมใหม่
        </button>
      </div>
    </div>
  </div>
  <script>
    // Set default date and time
    document.getElementById('reportDate').valueAsDate = new Date();
    document.getElementById('reportTime').value = new Date().toTimeString().slice(0, 5);
    let currentStep = 1;
    function showStep(step) {
      // Hide all steps
      document.getElementById('step1').classList.add('hidden');
      document.getElementById('step2').classList.add('hidden');
      document.getElementById('step3').classList.add('hidden');
      document.getElementById('successMessage').classList.add('hidden');
      // Show current step
      document.getElementById('step' + step).classList.remove('hidden');
      // Update step indicators
      document.querySelectorAll('.step').forEach((stepElement, index) => {
        if (index + 1 <= step) {
          stepElement.classList.add('active');
        } else {
          stepElement.classList.remove('active');
        }
      });
      currentStep = step;
    }
    function nextStep(step) {
      if (validateStep(currentStep)) {
        if (step === 3) {
          updateConfirmation();
        }
        showStep(step);
      }
    }
    function prevStep(step) {
      showStep(step);
    }
    function validateStep(step) {
      if (step === 1) {
        const required = ['fullName', 'email', 'position', 'department', 'location', 'phone'];
        for (let field of required) {
          if (!document.getElementById(field).value.trim()) {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน');
            document.getElementById(field).focus();
            return false;
          }
        }
      } else if (step === 2) {
        const required = ['reportDate', 'reportTime', 'assetName', 'assetNumber', 'issueDescription'];
        for (let field of required) {
          if (!document.getElementById(field).value.trim()) {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน');
            document.getElementById(field).focus();
            return false;
          }
        }
      }
      return true;
    }
    function updateConfirmation() {
      document.getElementById('confirm-fullName').textContent = document.getElementById('fullName').value;
      document.getElementById('confirm-email').textContent = document.getElementById('email').value;
      document.getElementById('confirm-position').textContent = document.getElementById('position').value;
      document.getElementById('confirm-department').textContent = document.getElementById('department').value;
      document.getElementById('confirm-location').textContent = document.getElementById('location').value;
      document.getElementById('confirm-phone').textContent = document.getElementById('phone').value;
      document.getElementById('confirm-reportDate').textContent = document.getElementById('reportDate').value;
      document.getElementById('confirm-reportTime').textContent = document.getElementById('reportTime').value;
      document.getElementById('confirm-assetName').textContent = document.getElementById('assetName').value;
      document.getElementById('confirm-assetNumber').textContent = document.getElementById('assetNumber').value;
      document.getElementById('confirm-issueDescription').textContent = document.getElementById('issueDescription').value;
    }
    // Form submission
    document.getElementById('repairForm').addEventListener('submit', async function(e) {
      e.preventDefault();
      if (!document.getElementById('termsAgree').checked) {
        alert('กรุณายอมรับเงื่อนไขการให้บริการ');
        return;
      }
      const submitBtn = e.target.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> กำลังส่งข้อมูล...';
      try {
        const formData = {
          userUuid: 'temp-user',
          fullName: document.getElementById('fullName').value,
          email: document.getElementById('email').value,
          position: document.getElementById('position').value,
          department: document.getElementById('department').value,
          location: document.getElementById('location').value,
          phone: document.getElementById('phone').value,
          assetName: document.getElementById('assetName').value,
          assetNumber: document.getElementById('assetNumber').value,
          issueDescription: document.getElementById('issueDescription').value,
          reportDate: document.getElementById('reportDate').value,
          reportTime: document.getElementById('reportTime').value,
          pdpaConsent: true
        };
        const response = await fetch('/api/tickets', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        const result = await response.json();
        if (result.success) {
          document.getElementById('success-ticketId').textContent = result.ticketId;
          showStep('success');
        } else {
          throw new Error(result.error);
        }
      } catch (error) {
        alert('เกิดข้อผิดพลาดในการส่งข้อมูล: ' + error.message);
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i> ส่งข้อมูลแจ้งซ่อม';
      }
    });
    // Initialize first step
    showStep(1);
  </script>
</body>
</html>`;
      return new Response(repairHtml, {
        headers: { 
          'Content-Type': 'text/html; charset=utf-8',
          ...corsHeaders 
        }
      });
    }

    // API Routes
    try {
      // ตัวอย่างการเพิ่มการตรวจสอบ session แบบง่าย (ต้องมีการ implement จริง)
      const requireAuth = async (request) => {
        // ดึง token จาก cookie หรือ header
        const cookieHeader = request.headers.get('Cookie');
        if (!cookieHeader) return null;
        const sessionMatch = cookieHeader.match(/session=([^;]+)/);
        if (!sessionMatch) return null;
        const sessionToken = sessionMatch[1];
        // ตรวจสอบ token ว่าถูกต้องหรือไม่
        // คำเตือน: การใช้ btoa/atob แบบนี้ไม่ปลอดภัย!
        try {
          const decoded = JSON.parse(atob(sessionToken));
          if (decoded.expires > Date.now()) {
            return decoded;
          }
        } catch (e) {
          console.error("Session decode error:", e);
        }
        return null;
      };
// Get all tickets
if (url.pathname === '/api/tickets' && request.method === 'GET') {
  // เพิ่มการตรวจสอบสิทธิ์ (อาจแสดงทั้งหมด หรือ ของตัวเอง ขึ้นอยู่กับ role)
  // const user = await requireAuth(request);
  // if (!user) {
  //   return new Response('Unauthorized', { status: 401, headers: corsHeaders });
  // }
  const tickets = await env.DB.prepare(`
    SELECT t.*, u.full_name, u.department, u.phone 
    FROM tickets t 
    LEFT JOIN users u ON t.user_uuid = u.uuid 
    ORDER BY t.created_at DESC
  `).all();
  return Response.json({
    success: true,
    tickets: tickets.results
  }, { headers: corsHeaders });
}

      // Create new ticket
if (url.pathname === '/api/tickets' && request.method === 'POST') {
  // เพิ่มการตรวจสอบสิทธิ์
  // const user = await requireAuth(request);
  // if (!user) {
  //   return new Response('Unauthorized', { status: 401, headers: corsHeaders });
  // }
  try {
    const data = await request.json();
    
    // Generate ticket ID (REP + YYMMDD + random 4 digits)
    const now = new Date();
    const dateStr = now.toISOString().slice(2,10).replace(/-/g, '');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `REP${dateStr}-${randomNum}`;
    
    // First, check if user exists, if not create one
    let user = await env.DB.prepare(`
      SELECT uuid FROM users WHERE email = ?
    `).bind(data.email).first();

    let userUuid = user ? user.uuid : crypto.randomUUID();

    if (!user) {
      // Create new user
      await env.DB.prepare(`
        INSERT INTO users (uuid, full_name, email, position, department, location, phone, role)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'User')
      `).bind(
        userUuid,
        data.fullName,
        data.email,
        data.position,
        data.department,
        data.location,
        data.phone
      ).run();
    }

    // Insert into tickets table
    const result = await env.DB.prepare(`
      INSERT INTO tickets (
        ticket_id, user_uuid, asset_name, asset_number, 
        issue_description, image_url, report_date, report_time, 
        pdpa_consent, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      ticketId,
      userUuid,
      data.assetName,
      data.assetNumber,
      data.issueDescription,
      '', // image_url (empty for now)
      data.reportDate,
      data.reportTime,
      true, // PDPA consent
      'pending'
    ).run();
    
    return Response.json({
      success: true,
      ticketId: ticketId,
      message: 'Ticket created successfully'
    }, { headers: corsHeaders });
    
  } catch (error) {
    return Response.json({
      success: false,
      error: error.message
    }, { 
      status: 500,
      headers: corsHeaders 
    });
  }
}
      // Get all users
if (url.pathname === '/api/users' && request.method === 'GET') {
  // เพิ่มการตรวจสอบสิทธิ์ (อาจต้องการสิทธิ์ admin)
  // const user = await requireAuth(request);
  // if (!user || user.userRole !== 'Admin') {
  //   return new Response('Forbidden', { status: 403, headers: corsHeaders });
  // }
  const users = await env.DB.prepare(`
    SELECT * FROM users ORDER BY full_name
  `).all();
  return Response.json({
    success: true,
    users: users.results
  }, { headers: corsHeaders });
}
      // Test database connection
      if (url.pathname === '/api/test' && request.method === 'GET') {
        const tables = await env.DB.prepare(`
          SELECT name FROM sqlite_master WHERE type='table'
        `).all();
        // Count records in each table
        const usersCount = await env.DB.prepare(`SELECT COUNT(*) as count FROM users`).first();
        const ticketsCount = await env.DB.prepare(`SELECT COUNT(*) as count FROM tickets`).first();
        const evaluationsCount = await env.DB.prepare(`SELECT COUNT(*) as count FROM evaluations`).first();
        return Response.json({
          success: true,
          message: 'Database connection successful!',
          tables: tables.results,
          counts: {
            users: usersCount ? usersCount.count : 0,
            tickets: ticketsCount ? ticketsCount.count : 0,
            evaluations: evaluationsCount ? evaluationsCount.count : 0
          }
        }, { headers: corsHeaders });
      }
      // Import API Routes - ต้องมีการตรวจสอบสิทธิ์ admin ที่นี่
      if (url.pathname.startsWith('/api/import/') && request.method === 'POST') {
        // ต้องมีการตรวจสอบว่าเป็น admin
        // const user = await requireAuth(request);
        // if (!user || user.userRole !== 'Admin') {
        //   return new Response('Forbidden', { status: 403, headers: corsHeaders });
        // }
        const route = url.pathname.split('/').pop();
        const { data } = await request.json();
        let tableName, columns, placeholders;
        switch (route) {
          case 'users':
            tableName = 'users';
            columns = '(uuid, line_user_id, line_display_name, line_picture_url, full_name, email, position, department, location, phone, role)';
            placeholders = '(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
            break;
          case 'tickets':
            tableName = 'tickets';
            columns = '(ticket_id, user_uuid, asset_name, asset_number, issue_description, image_url, report_date, report_time, pdpa_consent, status)';
            placeholders = '(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
            break;
          case 'evaluations':
            tableName = 'evaluations';
            columns = '(evaluation_id, ticket_id, user_uuid, technician_uuid, rating, comment, evaluation_date)';
            placeholders = '(?, ?, ?, ?, ?, ?, ?)';
            break;
          default:
            return new Response('Invalid import route', { status: 400, headers: corsHeaders });
        }
        let inserted = 0;
        let errors = [];
        for (let i = 0; i < data.length; i++) {
          const row = data[i];
          const values = Object.values(row);
          try {
            await env.DB.prepare(`INSERT INTO ${tableName} ${columns} VALUES ${placeholders}`).bind(...values).run();
            inserted++;
          } catch (e) {
            errors.push(`Row ${i + 1}: ${e.message}`);
          }
        }
        return Response.json({
          success: inserted > 0,
          message: `Imported ${inserted} records into ${tableName}. Errors: ${errors.length}.`,
          inserted: inserted,
          errors: errors
        }, { headers: corsHeaders });
      }
      // Clear All Data API - ต้องมีการตรวจสอบสิทธิ์ admin เท่านั้น
      if (url.pathname === '/api/clear-all' && request.method === 'POST') {
        // ต้องมีการตรวจสอบว่าเป็น admin
        // const user = await requireAuth(request);
        // if (!user || user.userRole !== 'Admin') {
        //   return new Response('Forbidden', { status: 403, headers: corsHeaders });
        // }
        await env.DB.prepare(`DELETE FROM evaluations`).run();
        await env.DB.prepare(`DELETE FROM tickets`).run();
        await env.DB.prepare(`DELETE FROM users`).run();
        return Response.json({
          success: true,
          message: 'All data cleared successfully!'
        }, { headers: corsHeaders });
      }
    } catch (error) {
      console.error("API Error:", error); // บันทึก log สำหรับ debug
      return Response.json({
        success: false,
        error: 'Internal Server Error' // ไม่ควรส่ง message จริงของ error กลับไปยัง client เพื่อความปลอดภัย
      }, {
        status: 500,
        headers: corsHeaders
      });
    }
    // 404 for unknown routes
    return new Response('❌ Route not found: ' + url.pathname, {
      status: 404,
      headers: {
        'Content-Type': 'text/plain',
        ...corsHeaders
      }
    });
  }
};
