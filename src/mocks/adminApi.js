const mockBookings = [
  { id: 1, user: 'John Doe', service: 'Haircut', date: '2023-05-15', time: '10:00 AM', status: 'Confirmed' },
  { id: 2, user: 'Jane Smith', service: 'Manicure', date: '2023-05-16', time: '2:00 PM', status: 'Pending' },
  { id: 3, user: 'Bob Johnson', service: 'Facial', date: '2023-05-17', time: '11:00 AM', status: 'Cancelled' },
  { id: 4, user: 'Alice Brown', service: 'Pedicure', date: '2023-05-18', time: '3:00 PM', status: 'Confirmed' },
  { id: 5, user: 'Charlie Wilson', service: 'Haircut', date: '2023-05-19', time: '9:00 AM', status: 'Pending' },
];

const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-1234', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-5678', status: 'Inactive' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '555-9012', status: 'Active' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', phone: '555-3456', status: 'Active' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', phone: '555-7890', status: 'Inactive' },
];

const mockServices = [
  { id: 1, name: 'Haircut', duration: '30 mins', price: '$25', status: 'Active' },
  { id: 2, name: 'Manicure', duration: '45 mins', price: '$35', status: 'Active' },
  { id: 3, name: 'Facial', duration: '60 mins', price: '$50', status: 'Inactive' },
  { id: 4, name: 'Pedicure', duration: '45 mins', price: '$40', status: 'Active' },
  { id: 5, name: 'Hair Coloring', duration: '90 mins', price: '$60', status: 'Active' },
];

export const fetchBookings = async (page = 1, limit = 5) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  return {
    data: mockBookings.slice(startIndex, endIndex),
    total: mockBookings.length,
    page,
    limit
  };
};

export const fetchUsers = async (page = 1, limit = 5) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  return {
    data: mockUsers.slice(startIndex, endIndex),
    total: mockUsers.length,
    page,
    limit
  };
};

export const fetchServices = async (page = 1, limit = 5) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  return {
    data: mockServices.slice(startIndex, endIndex),
    total: mockServices.length,
    page,
    limit
  };
};
