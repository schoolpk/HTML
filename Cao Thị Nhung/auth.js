// ===== auth.js: quản lý tài khoản người dùng bằng localStorage (mô phỏng, không có máy chủ) =====
// Dùng chung cho mọi trang: đăng ký, đăng nhập, cập nhật hồ sơ, đổi mật khẩu, xóa tài khoản.
(function () {
    var USERS_KEY = "changSpaUsers";
    var CURRENT_KEY = "changSpaCurrentUser";

    // Đọc dữ liệu JSON từ localStorage, lỗi hoặc chưa có thì trả về giá trị dự phòng.
    function read(key, fallback) {
        try {
            var value = JSON.parse(localStorage.getItem(key));

            return value === null || value === undefined ? fallback : value;
        } catch (error) {
            return fallback;
        }
    }

    // Ghi dữ liệu vào localStorage; trả về false nếu trình duyệt không cho lưu.
    function write(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            return false;
        }
    }

    // Băm mật khẩu đơn giản (chỉ để minh họa, không dùng cho hệ thống thật).
    function hash(text) {
        var result = 5381;

        for (var i = 0; i < text.length; i++) {
            result = ((result << 5) + result + text.charCodeAt(i)) | 0;
        }

        return String(result >>> 0);
    }

    function loadUsers() {
        var users = read(USERS_KEY, []);

        return Array.isArray(users) ? users : [];
    }

    function findIndex(users, email) {
        var target = String(email).trim().toLowerCase();

        for (var i = 0; i < users.length; i++) {
            if (users[i].email === target) {
                return i;
            }
        }

        return -1;
    }

    // Trả về bản sao thông tin người dùng, bỏ trường mật khẩu.
    function publicUser(user) {
        var copy = {};

        Object.keys(user).forEach(function (key) {
            if (key !== "pass") {
                copy[key] = user[key];
            }
        });

        return copy;
    }

    var Auth = {
        isEmail: function (value) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
        },

        // Chấm độ mạnh mật khẩu từ 0 đến 4.
        strength: function (password) {
            var score = 0;

            if (password.length >= 6) { score++; }
            if (password.length >= 10) { score++; }
            if (/[a-z]/.test(password) && /[A-Z]/.test(password)) { score++; }
            if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) { score++; }

            return score;
        },

        // Đăng ký tài khoản mới và tự động đăng nhập.
        register: function (name, email, password) {
            var users = loadUsers();

            name = String(name).trim();
            email = String(email).trim().toLowerCase();

            if (name.length < 2) { return { ok: false, error: "Họ tên phải có ít nhất 2 ký tự." }; }
            if (!Auth.isEmail(email)) { return { ok: false, error: "Email không hợp lệ." }; }
            if (password.length < 6) { return { ok: false, error: "Mật khẩu phải có ít nhất 6 ký tự." }; }
            if (findIndex(users, email) >= 0) { return { ok: false, error: "Email này đã được đăng ký." }; }

            var user = {
                name: name,
                email: email,
                pass: hash(password),
                phone: "",
                birthday: "",
                gender: "",
                address: "",
                joined: new Date().toISOString()
            };

            users.push(user);

            if (!write(USERS_KEY, users) || !write(CURRENT_KEY, email)) {
                return { ok: false, error: "Không lưu được dữ liệu vào trình duyệt." };
            }

            return { ok: true, user: publicUser(user) };
        },

        // Đăng nhập bằng email và mật khẩu.
        login: function (email, password) {
            var users = loadUsers();
            var index = findIndex(users, email);

            if (index < 0 || users[index].pass !== hash(password)) {
                return { ok: false, error: "Email hoặc mật khẩu không đúng." };
            }

            write(CURRENT_KEY, users[index].email);

            return { ok: true, user: publicUser(users[index]) };
        },

        logout: function () {
            try {
                localStorage.removeItem(CURRENT_KEY);
            } catch (error) { }
        },

        // Người dùng đang đăng nhập (hoặc null).
        current: function () {
            var email = read(CURRENT_KEY, null);
            var users = loadUsers();
            var index = email ? findIndex(users, email) : -1;

            return index >= 0 ? publicUser(users[index]) : null;
        },

        // Cập nhật các trường hồ sơ (không cho đổi email, mật khẩu, ngày tham gia).
        update: function (fields) {
            var users = loadUsers();
            var me = Auth.current();
            var index = me ? findIndex(users, me.email) : -1;

            if (index < 0) { return { ok: false, error: "Bạn chưa đăng nhập." }; }

            ["name", "phone", "birthday", "gender", "address"].forEach(function (key) {
                if (fields[key] !== undefined) {
                    users[index][key] = String(fields[key]).trim();
                }
            });

            if (!write(USERS_KEY, users)) { return { ok: false, error: "Không lưu được dữ liệu." }; }

            return { ok: true, user: publicUser(users[index]) };
        },

        changePassword: function (oldPassword, newPassword) {
            var users = loadUsers();
            var me = Auth.current();
            var index = me ? findIndex(users, me.email) : -1;

            if (index < 0) { return { ok: false, error: "Bạn chưa đăng nhập." }; }
            if (users[index].pass !== hash(oldPassword)) { return { ok: false, error: "Mật khẩu hiện tại không đúng." }; }
            if (newPassword.length < 6) { return { ok: false, error: "Mật khẩu mới phải có ít nhất 6 ký tự." }; }
            if (newPassword === oldPassword) { return { ok: false, error: "Mật khẩu mới phải khác mật khẩu hiện tại." }; }

            users[index].pass = hash(newPassword);
            write(USERS_KEY, users);

            return { ok: true };
        },

        // Xóa tài khoản đang đăng nhập.
        remove: function () {
            var users = loadUsers();
            var me = Auth.current();
            var index = me ? findIndex(users, me.email) : -1;

            if (index >= 0) {
                users.splice(index, 1);
                write(USERS_KEY, users);
            }

            Auth.logout();
        },

        // Thanh điều hướng: đã đăng nhập thì thay nút Đăng nhập/Đăng ký bằng tên người dùng và nút Đăng xuất.
        renderNav: function () {
            var box = document.querySelector(".auth-actions");
            var me = Auth.current();

            if (!box) { return; }

            var oldChip = box.querySelector(".user-chip");

            if (oldChip) { oldChip.remove(); }

            box.querySelectorAll(".auth-button").forEach(function (button) {
                button.hidden = !!me;
            });

            if (!me) { return; }

            var chip = document.createElement("span");
            var profile = document.createElement("button");
            var logout = document.createElement("button");

            chip.className = "user-chip";
            profile.type = "button";
            profile.className = "auth-button register-button";
            profile.textContent = "👤 " + me.name.split(" ").pop();
            profile.title = "Trang người dùng";
            profile.onclick = function () { window.location.href = "nguoi-dung.html"; };
            logout.type = "button";
            logout.className = "auth-button login-button";
            logout.textContent = "Đăng xuất";
            logout.onclick = function () {
                Auth.logout();
                window.location.href = "index.html";
            };

            chip.appendChild(profile);
            chip.appendChild(logout);
            box.appendChild(chip);
        }
    };

    window.Auth = Auth;
    Auth.renderNav();
})();