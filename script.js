const audio = document.getElementById('bgMusic');
const statusText = document.getElementById('status');

function openAndPlay() {
    // খাম খোলার অ্যানিমেশন
    document.getElementById('envelope').classList.toggle('open');
    
    // গান প্লে করা (ইউজার ক্লিক করার সাথে সাথে ব্রাউজার এটি অ্যালাউ করবে)
    if (audio.paused) {
        audio.play().then(() => {
            statusText.innerText = "🎵 Now Playing: Mubarak Eid Mubarak";
        }).catch(err => {
            console.log("Error playing music: ", err);
            statusText.innerText = "Click again to play music!";
        });
    }
}

function showSalami(e) {
    e.stopPropagation(); // যাতে খাম বন্ধ না হয়
    document.getElementById('salamiModal').style.display = 'flex';
}

function giveSalami(amount) {
    document.getElementById('salamiModal').style.display = 'none';
    alert("ঈদ মোবারক! আপনি " + amount + " টাকা সালামি পেয়েছেন।");
}