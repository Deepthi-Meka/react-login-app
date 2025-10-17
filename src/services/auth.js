export const loginUser = async (credentials) => {
  // Simulate API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.email && credentials.password) {
        resolve({ 
          success: true, 
          user: { 
            email: credentials.email,
            name: 'Test User' 
          }
        });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000);
  });
};