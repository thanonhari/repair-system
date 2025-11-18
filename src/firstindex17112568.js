// src/index.js - Complete Repair System API
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Control-Allow-Headers': 'Content-Type, Authorization',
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
      const lineAuthUrl = new URL('https://access.line.me/oauth2/v2.1/authorize');
      lineAuthUrl.searchParams.set('response_type', 'code');
      lineAuthUrl.searchParams.set('client_id', env.LINE_CHANNEL_ID || '2007823456');
      lineAuthUrl.searchParams.set('redirect_uri', 'https://repair-system.thanonhari.workers.dev/api/auth/callback');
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
        // Exchange code for access token
        const tokenResponse = await fetch('https://api.line.me/oauth2/v2.1/token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            grant_type: 'authorization_code',
            code: code,
            redirect_uri: 'https://repair-system.thanonhari.workers.dev/api/auth/callback',
            client_id: env.LINE_CHANNEL_ID || '2007823456',
            client_secret: env.LINE_CHANNEL_SECRET || 'your-channel-secret',
          }),
        });

        const tokenData = await tokenResponse.json();

        if (!tokenResponse.ok) {
          throw new Error(`Line API Error: ${tokenData.error} - ${tokenData.error_description}`);
        }

        // Get user profile from Line
        const profileResponse = await fetch('https://api.line.me/v2/profile', {
          headers: {
            'Authorization': `Bearer ${tokenData.access_token}`,
          },
        });

        const profile = await profileResponse.json();

        if (!profileResponse.ok) {
          throw new Error(`Line Profile Error: ${profile.message}`);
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

        // Create simple session token
        const sessionToken = btoa(JSON.stringify({
          userId: user.uuid,
          userName: user.full_name,
          userRole: user.role,
          expires: Date.now() + (24 * 60 * 60 * 1000)
        }));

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
            'Set-Cookie': `session=${sessionToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`
          }
        });

      } catch (error) {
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

    // API Routes
    try {
      // Get all tickets
      if (url.pathname === '/api/tickets' && request.method === 'GET') {
        const tickets = await env.DB.prepare(`
          SELECT t.*, u.full_name, u.department, u.phone 
          FROM tickets t 
          LEFT JOIN users u ON t.user_uuid = u.uuid 
          ORDER BY t.created_at DESC
        `).all();
        
        return Response.json({
          success: true,
          data: tickets.results
        }, { headers: corsHeaders });
      }

      // Create new ticket
      if (url.pathname === '/api/tickets' && request.method === 'POST') {
        const data = await request.json();
        
        // Generate ticket ID (REP + YYMMDD + random 4 digits)
        const now = new Date();
        const dateStr = now.toISOString().slice(2,10).replace(/-/g, '');
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const ticketId = `REP${dateStr}-${randomNum}`;
        
        const result = await env.DB.prepare(`
          INSERT INTO tickets (ticket_id, user_uuid, asset_name, asset_number, issue_description, image_url, report_date, report_time, pdpa_consent, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
        `).bind(
          ticketId,
          data.userUuid || 'temp',
          data.assetName,
          data.assetNumber,
          data.issueDescription,
          data.imageUrl || '',
          data.reportDate,
          data.reportTime,
          data.pdpaConsent || true
        ).run();
        
        return Response.json({
          success: true,
          ticketId: ticketId,
          message: 'Ticket created successfully'
        }, { headers: corsHeaders });
      }

      // Get all users
      if (url.pathname === '/api/users' && request.method === 'GET') {
        const users = await env.DB.prepare(`
          SELECT * FROM users ORDER BY full_name
        `).all();
        
        return Response.json({
          success: true,
          data: users.results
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

    } catch (error) {
      return Response.json({
        success: false,
        error: error.message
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