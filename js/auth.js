const AuthService = {
    getUsers() {
        return JSON.parse(localStorage.getItem('users')) || [];
    },

    saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    },

    register(name, email, password, answer) {
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            (window.showToast || function(m){ alert(m); })('Usuario ya existe','warning');
            return false;
        }

        users.push({ name, email, password, answer });
        this.saveUsers(users);
        (window.showToast || function(m){ alert(m); })('Registro exitoso','success');
        window.location.href = '/pages/login.html';
        return true;
    },

    login(email, password) {
        const user = this.getUsers().find(u => u.email === email && u.password === password);
        if (user) {
            const session = { email: user.email, name: user.name, createdAt: Date.now() };
            localStorage.setItem('session', JSON.stringify(session));
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('login_success', JSON.stringify(user));
            try { if (window.CartService) CartService.updateBadge(); } catch (e) {}
            // show toast and redirect shortly so the toast is visible
            try { (window.showToast || function(m){ alert(m); })('sesión iniciada','success'); } catch (e) {}
            setTimeout(() => { window.location.href = '/index.html'; }, 600);
            return true;
        } else {
            (window.showToast || function(m){ alert(m); })('Credenciales incorrectas','error');
            return false;
        }
    },

    logout() {
        localStorage.removeItem('session');
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('login_success');
        if (window.CartService) CartService.updateBadge();
        window.location.href = '/index.html';
    },

    resetPassword(email, answer, newPassword) {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.email === email && u.answer === answer);
        if (idx === -1) {
            (window.showToast || function(m){ alert(m); })('No se encontró usuario con esa información','error');
            return false;
        }
        users[idx].password = newPassword;
        this.saveUsers(users);
        (window.showToast || function(m){ alert(m); })('Contraseña actualizada con éxito','success');
        window.location.href = '/pages/login.html';
        return true;
    },

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('session')) || null;
    },

    isLoggedIn() {
        return localStorage.getItem('loggedIn') === 'true' && !!localStorage.getItem('session');
    }
};