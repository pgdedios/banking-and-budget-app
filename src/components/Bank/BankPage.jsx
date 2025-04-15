// import React, { useState } from 'react';
// import BankUserTable from "../../parts/bank-user-table/BankUserTable";
// import BankDropdownTable from '../../parts/bank-dropdown-table/BankDropdownTable';


// const BankPage = () => {
//   const [users, setUsers] = useState(usersData);

  // const handleUserDelete = (userId) => {
  //   // Filter out the deleted user from the list
  //   setUsers(users.filter((user) => user.id !== userId));
  // };

//   const handleUserAdd = (newUser) => {
//     // Add the new user to the list
//     setUsers([...users, newUser]);
//   };

//   const handleUserSelect = (selectedUser) => {
//     console.log('Selected User:', selectedUser);
//     // Handle user selection (this can be passed to another component or used here)
//   };

//   return (
//     <div>
//       <BankUserTable users={users} onUserDelete={handleUserDelete} onUserAdd={handleUserAdd} />
//       <BankDropdownTable users={users} onUserSelect={handleUserSelect} />
//     </div>
//   );
// };

// export default BankPage;
