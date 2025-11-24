import { MOCK_CUSTOMERS, MOCK_TAILORS, Tailor, Customer } from './data';
export type { Tailor, Customer };

export const loginTailor = (username: string, password: string): Tailor | null => {
    const tailor = MOCK_TAILORS.find(
        (t) => t.username === username && t.password === password
    );
    return tailor || null;
};

export const loginCustomer = (email: string, password: string): Customer | null => {
    const customer = MOCK_CUSTOMERS.find(
        (c) => c.email === email && c.password === password
    );
    return customer || null;
};

export const getCustomerById = (id: string): Customer | undefined => {
    return MOCK_CUSTOMERS.find((c) => c.id === id);
};

export const searchCustomers = (query: string): Customer[] => {
    const lowerQuery = query.toLowerCase();
    return MOCK_CUSTOMERS.filter(
        (c) =>
            c.name.toLowerCase().includes(lowerQuery) ||
            c.phone.includes(query) ||
            c.email.toLowerCase().includes(lowerQuery)
    );
};
