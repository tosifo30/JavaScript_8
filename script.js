// Assigment 8 By tosifo

const company={
    name:"tech Solution",
    employees:{
        emp1:{
            name:'Ali',
            role:"Develpor",
            salary:7000,
        },
        emp2:{
            name:"tauseef",
            role:"Frontend Develpor",
            salary:800000,
        }
    }
}

console.log(company.employees.emp1.role);
console.log(company.employees.emp2.salary);

// Done


const product={
    id:101,
    name:"Headphones",
    price:3500
};
console.log(product);
product.price=4000;
console.log(product);

// Done



const student={
    name:"tosifo",
    age:20,
    subject:["Html","css","javascript","bootstrap","github"]
}
    console.log(student.subject);
    console.log(student.subject[1]);

    // Done


    const stutentdata = [
        {name:"tosifo",
         mark:90,  
        },
        {
            name:"bilal",
            mark:20
        },
        {
            name:"Ahmad",
            mark:80
        }
    ];
    console.log(stutentdata[0].name);
    console.log(stutentdata[2].mark);


     // Done


     const user={
        userName:"Tauseef Ahmad",
        portfolio:{
            email: "tauseefahamd11201@gmail.com",
            addres:{
                city:"lakki marwat",
                zip:28350
            }
        }
     };
     console.log(user.portfolio.email);
     console.log(user.portfolio.addres.city);
     
     // Done



     const order={
        orderid:"004",
        delivery:{
            status:"pending",
            days:3
        }
     }

    order.delivery.status="Sarai Naurang";//add a delevey place
    console.log(order);
    
     // Done

     const cart={
        items:[
            {
            name:"Shirt",
            price:3000
        },
        {
            name:"shoes",
            price:5000
        }
      ]

     }
     console.log(cart.items[1].name);
     cart.items[1].price=2200//change there price 
     console.log(cart.items[1]);
     
     // Done


     const mobile ={
        brand:"Iphone",
        model:"13 pro max"
     };
     mobile.rate=20000//add another item in object
     console.log(mobile);
     
     // Done


     const car={
        brand:"BMW",
        model:"BN1600",
        year:2024
     }

     for(let key in car){
        console.log(key);//console all key of car 
        console.log(car[key]);//console all value of car
        
     }

     // Done

     const menuitem={
        name:"burger",
        price:310,
        available:true
     }
     console.log(menuitem.name);
     console.log(menuitem.price);

     menuitem.available=false//chage value

    console.log(menuitem);
    
     
     

