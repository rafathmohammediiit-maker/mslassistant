# 🚀 STRAPI INSTALLATION OPTIONS

## ⚡ Quick Links

| Your OS | Installation Method | Time |
|---------|-------------------|------|
| **Windows** | Double-click `install-strapi.bat` | 10 min |
| **Mac/Linux** | Run `bash install-strapi.sh` | 10 min |
| **PowerShell** | Run `powershell -ExecutionPolicy Bypass -File install-strapi.ps1` | 10 min |
| **Manual** | See "Manual Installation" below | 10 min |

---

## 🖥️ Windows Users (EASIEST)

### Option 1: Batch Script (Recommended)

1. Go to: `Documents/mslassistant`
2. Double-click: `install-strapi.bat`
3. Wait for completion (~10 minutes)
4. Follow on-screen instructions

**That's it!** Strapi will be installed in `Documents/strapi-msl`

### Option 2: PowerShell

```powershell
cd Documents/mslassistant
powershell -ExecutionPolicy Bypass -File install-strapi.ps1
```

---

## 🍎 Mac Users

```bash
cd Documents/mslassistant
bash install-strapi.sh
```

---

## 🐧 Linux Users

```bash
cd ~/Documents/mslassistant
bash install-strapi.sh
```

---

## 📝 Manual Installation (All OS)

If scripts don't work, do this manually:

```bash
# 1. Navigate to Documents
cd ~/Documents  # Mac/Linux
cd $env:USERPROFILE\Documents  # PowerShell

# 2. Create Strapi project
npm create strapi-app@latest strapi-msl -- --quickstart

# 3. Wait for completion (5-10 minutes)
```

---

## 📋 After Installation

### Step 1: Strapi Admin Setup

When installation completes, browser opens automatically:
- **URL**: http://localhost:1337/admin
- **Action**: Create admin account (email + password)

### Step 2: Create Content

Follow: [QUICK_START.md](QUICK_START.md)

Takes ~15 minutes to create all content types and sample data

### Step 3: Run Both Servers

**Terminal 1: Strapi**
```bash
cd Documents/strapi-msl
npm run develop
# Runs on http://localhost:1337
```

**Terminal 2: Next.js**
```bash
cd Documents/mslassistant
npm run dev
# Runs on http://localhost:3000
```

Visit http://localhost:3000 and you should see Strapi content!

---

## 📊 Installation Time Breakdown

| Step | Time | What You Do |
|------|------|-----------|
| Run installer | 10 min | Double-click/run script |
| Create admin | 2 min | Enter email & password |
| Create content types | 15 min | Follow QUICK_START.md |
| Add sample content | 5 min | Copy/paste data |
| Configure permissions | 5 min | Check boxes in admin |
| **Total** | **37 min** | |

---

## ✅ What Each Script Does

### Windows (`install-strapi.bat`)
- ✓ Checks Node.js installation
- ✓ Creates `strapi-msl` directory
- ✓ Runs `npm create strapi-app` command
- ✓ Waits for completion
- ✓ Shows next steps

### Mac/Linux (`install-strapi.sh`)
- ✓ Same as above for Unix systems
- ✓ Uses bash instead of batch

### PowerShell (`install-strapi.ps1`)
- ✓ Windows with PowerShell engine
- ✓ Colored output
- ✓ Error handling
- ✓ Option to continue if directory exists

---

## 🆘 If Installation Fails

### Error: "Command not found: node"
**Solution**: Install Node.js from https://nodejs.org/
- Download LTS version
- Run installer
- Restart terminal
- Try again

### Error: "EACCES: permission denied"
**Solution (Mac/Linux)**:
```bash
sudo chown -R $(whoami) /usr/local/lib/node_modules
npm install -g npm
```

### Error: "npm ERR! code ERESOLVE"
**Solution**:
```bash
cd strapi-msl
npm install --legacy-peer-deps
```

### Port 1337 already in use
**Solution**: Kill process on port 1337
```bash
# Mac/Linux
lsof -i :1337 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows
netstat -ano | findstr :1337
taskkill /PID <PID> /F
```

---

## 🔄 If You Already Installed Strapi

### Start from scratch:
```bash
cd Documents
rm -rf strapi-msl
# Run installer again
```

### Keep existing, just run:
```bash
cd Documents/strapi-msl
npm run develop
```

---

## 📚 Next Steps After Installation

1. **Admin Setup** - Create account
2. **Content Types** - Follow [QUICK_START.md](QUICK_START.md)
3. **Run Servers** - Start both terminals
4. **Test** - Visit http://localhost:3000
5. **Verify** - Check footer & navigation show Strapi content

---

## 🎯 Success Indicators

When done, you should see:

✅ Strapi running on http://localhost:1337
✅ Admin dashboard accessible
✅ Next.js app running on http://localhost:3000
✅ Footer shows "© 2025 MSL Assistant"
✅ Navigation items from Strapi
✅ No console errors

---

## 💡 Pro Tips

1. **Keep both servers running** during development
2. **Always publish content** in Strapi (not just save)
3. **Enable API permissions** for each content type
4. **Test endpoints** before developing components:
   ```bash
   curl http://localhost:1337/api/footer
   ```

---

## 📞 Support

If you get stuck:
1. Check [QUICK_START.md](QUICK_START.md)
2. Check [STRAPI_TESTING_GUIDE.md](STRAPI_TESTING_GUIDE.md)
3. Check [STRAPI_MANUAL_SETUP.md](STRAPI_MANUAL_SETUP.md)

---

## 🚀 Ready?

Pick your OS and click:

- **Windows**: `install-strapi.bat`
- **Mac/Linux**: `install-strapi.sh`
- **Manual**: Follow steps above

---

**Installation time: ~10 minutes**
**Total setup time: ~37 minutes**

Let's go! 🎉
