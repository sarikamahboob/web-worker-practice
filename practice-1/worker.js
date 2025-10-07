self.onmessage = (e) => {
  if (e.data === 'sum') {
    let sum = 0;
    for (let i = 0; i < 100000000; i++) {
      sum += i;
    }
    self.postMessage(sum);
  }
};

