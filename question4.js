
function scheduleJobs(jobs) {
  if (!Array.isArray(jobs) || jobs.length === 0) {
    throw new Error("Jobs must be a non-empty array.");
  }
  const sortedJobs = [...jobs].sort((a, b) => b.profit - a.profit);

  const maxDeadline = Math.max(...sortedJobs.map(job => job.deadline));
  const slots = new Array(maxDeadline + 1).fill(null);

  let totalProfit = 0;

  for (const job of sortedJobs) {
    for (let day = job.deadline; day >= 1; day--) {
      if (!slots[day]) {
        slots[day] = job;
        totalProfit += job.profit;
        break; 
      }
    }
  }

  const sequence = slots
    .filter(job => job !== null)
    .map(job => job.id);

  return { sequence, totalProfit };
}


const jobs1 = [
  { id: "A", deadline: 4, profit: 20 },
  { id: "B", deadline: 1, profit: 10 },
  { id: "C", deadline: 1, profit: 40 },
  { id: "D", deadline: 1, profit: 30 }
];

const result1 = scheduleJobs(jobs1);
console.log("Case 1:");
console.log("Sequence:", result1.sequence);
console.log("Total Profit:", result1.totalProfit);

const jobs2 = [
  { id: "A", deadline: 2, profit: 100 },
  { id: "B", deadline: 1, profit: 19 },
  { id: "C", deadline: 2, profit: 27 },
  { id: "D", deadline: 1, profit: 25 },
  { id: "E", deadline: 3, profit: 15 }
];

const result2 = scheduleJobs(jobs2);
console.log("\nCase 2:");
console.log("Sequence:", result2.sequence);
console.log("Total Profit:", result2.totalProfit);