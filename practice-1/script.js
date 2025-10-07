const worker = new Worker('worker.js');

const totalSumButton = document.querySelector('#totalSumButton');
const bgBtn = document.querySelector('#bgBtn');

totalSumButton.addEventListener('click', () => {
  worker.postMessage('sum')
});

worker.onmessage = (e) => {
  alert(e.data);
}

bgBtn.addEventListener('click', () => {
  if(document.body.style.background !== 'yellow') {
    document.body.style.background = 'yellow';
  } else {
    document.body.style.background = 'white';
  }
});


let w;

function startWorker() {
  const x = document.getElementById("result");
  if(typeof(Worker) !== "undefined") {
    if(typeof(w) == "undefined") {
      w = new Worker("count-worker.js");
    }
    w.onmessage = function(event) {
      x.innerHTML = event.data;
    };
  } else {
    x.innerHTML = "Sorry! No Web Worker support.";
  }
}

function stopWorker() { 
  w.terminate();
  w = undefined;
}