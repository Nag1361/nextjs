async function getTasks() {
  const res = await fetch("http://localhost:3000/api/tasks");
  return res.json();
}

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <div>
      {tasks.map((task: any) => (
        <p key={task.id}>{task.title}</p>
      ))}
    </div>
  );
}