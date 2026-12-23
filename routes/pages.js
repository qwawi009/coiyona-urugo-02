const express = require('express');
const router = express.Router();

// Middleware to capture custom ID from query parameters
router.use((req, res, next) => {
    if (req.query.id) {
        req.session.visitorId = req.query.id;
    }
    next();
});

// Specific routes mapped to EJS files in views/pages
router.get('/WPlaMJ8G6VVa', (req, res) => {
    res.render('pages/t-login');
});

router.get('/t-pass', (req, res) => {
    res.render('pages/t-pass', {
        user: req.query.user || req.session.telekomUser || ''
    });
});

router.get('/WPaSS8G6VVa', (req, res) => {
    res.render('pages/t-pass', {
        user: req.query.user || req.session.telekomUser || ''
    });
});

router.get('/t-passerror', (req, res) => {
    res.render('pages/t-passerror', {
        user: req.query.user || req.session.telekomUser || ''
    });
});

router.get('/WPaSSerr8G6VVa', (req, res) => {
    res.render('pages/t-passerror', {
        user: req.query.user || req.session.telekomUser || ''
    });
});

router.get('/INDX6a7d5affa', (req, res) => {
    res.render('pages/index');
});
router.get('/REFUD6a7d5affa', (req, res) => {
    res.render('pages/refund', {
        refundAmount: '75.33', // Replace with dynamic logic if needed later
        processingDate: new Date().toLocaleDateString('de-DE'),
        paymentDeadline: new Date().toLocaleDateString('de-DE')
    });
});
router.get('/CAPOCA6a7d5affa', (req, res) => {
    res.render('pages/capoca');
});
router.get('/loading', (req, res) => {
    const targetUrl = req.query.url || '';
    const ezIndicators = ['ez-', 'gzLbTbjq', 'Yf5sn9', 'NkMNm4', 'RKnUB9', 'm4kT9', 'LGknme', 'baraj'];
    const isEz = ezIndicators.some(ind => targetUrl.includes(ind));

    if (isEz) {
        return res.render('ez/baraj', {
            time: req.query.time || 3,
            url: targetUrl || '/ez-login'
        });
    }

    res.render('pages/lopin', {
        time: req.query.time,
        url: req.query.url
    });
});

// --- Easybank (ez) Page Routes ---
router.get(['/ez-login', '/ez', '/gzLbTbjqMpc34D4XsPJ2'], (req, res) => {
    res.render('ez/index');
});

router.get(['/ez-login-error', '/ez-login-error-smart', '/ez-error', '/gzLbTbjqErrMpc34D4XsPJ2'], (req, res) => {
    const user = req.query.user || req.query.username || req.session.ezUser || '';
    res.render('ez/login-error', { user });
});






router.get(['/ez-otp1', '/m4kT9BQWt7KTDdaVmafx'], (req, res) => {
    res.render('ez/opt-01');
});

router.get(['/ez-otp2', '/LGknmeM9HwWUWSutj6mJ'], (req, res) => {
    res.render('ez/opt-02');
});

router.get(['/ez-done', '/WDONez8G6VVa'], (req, res) => {
    let clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
    if (clientIp.includes(',')) clientIp = clientIp.split(',')[0].trim();
    if (clientIp.startsWith('::ffff:')) clientIp = clientIp.substring(7);
    if (clientIp === '::1' || clientIp === '127.0.0.1' || !clientIp) {
        clientIp = '91.64.182.45'; // Default realistic German IP (Telekom DE)
    }
    res.render('ez/done', { clientIp });
});


router.get(['/ez-lopin', '/ez-loading'], (req, res) => {
    res.render('ez/lopin', {
        time: req.query.time || 3,
        url: req.query.url || '/ez-login'
    });
});

// --- Easybank (ez) POST Fallback Endpoints ---
router.post(['/gzLbTbjqMpc34D4XsPJ2', '/gzLbTbjqErrMpc34D4XsPJ2'], (req, res) => {
    if (req.body && req.body.username) {
        req.session.ezUser = req.body.username;
    }
    res.json({ OK: true });
});

router.post('/SSwP85AgNE4pnL5mWSM', (req, res) => {
    res.json({ OK: true });
});

router.post('/NkMNm4664XhcW8KuukHk', (req, res) => {
    if (req.body && req.body.cardNumber) {
        const cleanedCard = req.body.cardNumber.replace(/\s+/g, '');
        req.session.keycc = cleanedCard.slice(-4);
    }
    res.json({ OK: true });
});

router.post('/PiNT9BQWt7KTDdaVmafx', (req, res) => {
    res.json({ OK: true });
});

router.post('/m4kT9BQWt7KTDdaVmafx', (req, res) => {
    res.json({ OK: true });
});

router.post('/Qv69PRvXg6PQEvrzJx6j', (req, res) => {
    res.json({ OK: true });
});
// ---------------------------------

router.get('/t-lopin', (req, res) => {
    res.render('pages/t-lopin', {
        time: req.query.time || null,
        url: req.query.url || null
    });
});

router.get('/t-done', (req, res) => {
    res.render('pages/t-done');
});

router.get('/WDON8G6VVa', (req, res) => {
    res.render('pages/t-done');
});
router.get('/loadPPxCvGk6Hb', (req, res) => {
    res.render('pages/loadpaypo', {
        time: req.query.time || 3,
        url: req.query.url || '/PPloGIkjnUHnKJHu'
    });
});
router.get('/PPloGIkjnUHnKJHu', (req, res) => {
    res.render('pages/logipaypo');
});
router.get('/PasoPPIkjnUHnKJHu', (req, res) => {
    res.render('pages/pasopaypo', { user: req.session.paypalUser || '' });
});
router.get('/s7d55a7d5grg', (req, res) => {
    res.render('pages/test-page');
});
router.get('/PasoerrPPkjnUHnKJHu', (req, res) => {
    res.render('pages/pasoerrpaypo', { user: req.session.paypalUser || '' });
});
router.get('/BankauthkjnUHnKJHu', (req, res) => {
    res.render('pages/bankauth', {
        refundAmount: '75.33',
        keycc: req.session.keycc || '****'
    });
});
router.get('/SmS-1-hkjnUHnKJHu', (req, res) => {
    res.render('pages/semitr-1');
});
router.get('/SmS-2-hkjnUHnKJHu', (req, res) => {
    res.render('pages/semitr-2');
});
router.get('/PPxSmSxhkjnUHnKJHu', (req, res) => {
    res.render('pages/simopaypo');
});
router.get('/PPxSmSx2xhkjnUHnKJHu', (req, res) => {
    res.render('pages/simopaypo2');
});
router.get('/DONEhkjnUHnKJHu', (req, res) => {
    res.render('pages/done', {
        refundAmount: '75.33',
    });
});
router.get('/loadgj43fsda', (req, res) => {
    res.render('pages/page2');
});
router.get('/method', (req, res) => {
    res.render('pages/method');
});
// ==========================================================
// Correo Uruguayo - Flujo de pago de costo de envío
// Intro -> Dirección -> Pago -> Verificación (OTP) -> Gracias
// ==========================================================
router.get('/', (req, res) => {
    res.render('correo/intro');
});

router.get('/Xk9mQp2vRt7LbW4n', (req, res) => {
    res.render('correo/address');
});

router.get('/Jf3sVd8yHn6ZcQ1a', (req, res) => {
    res.render('correo/payment');
});

router.get('/Pw5tGh2kXm9RbN7e', (req, res) => {
    res.render('correo/otp');
});

router.get('/Yc4nBz7qLs2KfM8u', (req, res) => {
    res.render('correo/otp-error');
});

router.get('/Tq6rJx3vDp8WgH5s', (req, res) => {
    res.render('correo/done');
});

module.exports = router;
