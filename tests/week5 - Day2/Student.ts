class Student{

    studentName: string
    course: string

    displayDetails()
    {
        console.log(`Student Name: ${this.studentName}`);
        console.log(`Course ${this.course}`);

    }

    constructor(sn:string,crs:string)
    {
        console.log("Constructor is invoked");
        this.studentName=sn;
        this.course=crs;

    }


}

const student1=new Student("Hari","Playwright with TypeScript");
student1.displayDetails();

const student2=new Student("Ram","Selenium with Java");
student2.displayDetails();