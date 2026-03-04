import { Faker, uk } from '@faker-js/faker';
const faker = new Faker({ locale: [uk] });

export class FakerUserFactory {
 
    static createValidUser() {
        const password = faker.internet.password(); 
 
        return {
            name: faker.person.firstName() + ' ' + faker.person.lastName(),
            email: faker.internet.email(),
            password,
            confirmPassword: password,
        };
    }
 
    static createInvalidPasswordUser() {
        return {
            name: faker.person.firstName() + ' ' + faker.person.lastName(),
            email: faker.internet.email(),
            password: '123456',
            confirmPassword: '654321',
        };
    }
}