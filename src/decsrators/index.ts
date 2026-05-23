//Decoration class, method, property, parameter larni kucahytrib beradi!
const requiredFields: string[] = [];

function Required(target: any, propertyKey: string) {
  requiredFields.push(propertyKey);
}

class User {
  @Required
  name!: string;

  @Required
  email!: string;

  getUser() {
    return {
      name: this.name,
      email: this.email,
    };
  }
}

const user = new User();
user.name = "Alex";
console.log('user.name');


user.email = "email";
console.log(user.email);

function validation(obj: any): boolean {
  for (const field of requiredFields) {
    if (!obj[field]) {
      return false;
    }
  }
  return true;
}



//Metod deractorlari ham mavjud! Ular metodlarni kucahytrib beradi! Quyida metod dekoratori misoli keltirilgan:
const requiredFields: string[] = [];

function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`[LOG] ${propertyKey} methon running`);

    const result = originalMethod.apply(this, args);

    console.log(`[LOG] ${propertyKey} methon result: ${result}`);

    return result;
  };

  return descriptor;
}

class UserService {
  @Log
  getUserById(id: string): string {
    return `User #${id}`;
  }

  @Log
  deleteUser(id: string) {
    return `User deleted by id: #${id}`;
  }
}

const user = new UserService();
user.getUserById('123');
user.deleteUser('34');