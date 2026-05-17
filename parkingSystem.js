
//2. Design logic for a smart parking system that prevents duplicate parking entries.
let cars = [];
const parkingLogic = (car) => {
  if (cars.includes(car)) {
    console.log("Duplicate");
    return;
  } else {
    cars.push(car);
    console.log("Car Parked");
  }
};
//   parkingLogic("bmw")
//   parkingLogic("bmw")
//   parkingLogic("f1")
//   parkingLogic("bnz")
//   console.log(cars);

//Method 2 Object
const parking = {
  cars: [],
  enter(car) {
    if (this.cars.includes(car)) {
      console.log("Duplicate: Car with this name already exists");
      return;
    } else {
      this.cars.push(car);
      console.log(`${car} Parked`);
    }
  },

  exit(car) {
    const index = this.cars.indexOf(car);
    if (index < 0) {
      console.log("Car not found");
      return;
    } else {
      const exited = this.cars.splice(index, 1).toLocaleString();

      console.log(`${exited} exits the parking area `);
    }
  },
};
parking.enter("Ferrari");
parking.enter("F1");
parking.enter("Bently");
parking.enter("Bently");
parking.enter("BMW");
parking.exit("F1");
console.table(parking.cars);
