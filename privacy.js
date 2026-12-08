// Put the email address together in the browser, so bots reading raw HTML never see it.
const mail = ['connect.evangelinarajendran', 'gmail.com'].join('@')
document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + mail })
document.querySelectorAll('[data-mail-text]').forEach(s => { s.textContent = mail })
