const runTasks = async (
  tasks: Array<() => Promise<any>>,
  concurrencyLimit: number,
) => {
  let counter = 0;
  const executeTask = async () => {
    const task = tasks.shift();
    if (!task) return;
    counter++;
    task().finally(() => {
      counter--;
      if (counter < concurrencyLimit) {
        executeTask();
      }
    });
  };
  while (counter < concurrencyLimit && tasks.length > 0) {
    executeTask();
  }
};

function createTask(id: number, delay: number): () => Promise<string> {
  return async () => {
    console.log(`Starting task ${id}`);

    await new Promise((resolve) => setTimeout(resolve, delay));

    console.log(`Finished task ${id}`);

    return `Result ${id}`;
  };
}

const tasks = [
  createTask(1, 3000),
  createTask(2, 1000),
  createTask(3, 2000),
  createTask(4, 1500),
  createTask(5, 500),
];

runTasks(tasks, 2).then(console.log);
