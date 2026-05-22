
window.onload = function() {
    if(localStorage.getItem('heroTitle')) {
        document.getElementById('heroTitle').innerText =
        localStorage.getItem('heroTitle');
    }

    if(localStorage.getItem('heroText')) {
        document.getElementById('heroText').innerText =
        localStorage.getItem('heroText');
    }

    if(localStorage.getItem('whyText')) {
        document.getElementById('whyText').innerText =
        localStorage.getItem('whyText');
    }
}
