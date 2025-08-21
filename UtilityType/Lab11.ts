interface Employee {
  id: number;
  name: string;
  salary: number;
  department: string;
}

type PublicEmployee = Omit<Employee,"salary">;

const employee:PublicEmployee={
    id:2,
    name:"Supata",
    department:"sususu"
}