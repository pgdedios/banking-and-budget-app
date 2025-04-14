import React, { useState } from 'react';
import usersData from '../../assets/jsons/users.json';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

export default function BankDropdown({ onUserSelect }) {
  const [selectedUserId, setSelectedUserId] = useState('');

  const handleChange = (event) => {
    const userId = event.target.value;
    setSelectedUserId(userId);
    const selectedUser = usersData.find((user) => user.id === userId);
    if (selectedUser && onUserSelect) {
      onUserSelect(selectedUser);
    }
  };

  return (
    <div>
      <FormControl sx={{ m: 1, minWidth: 120, width: 500 }}>
        <Select
          value={selectedUserId}
          onChange={handleChange}
          displayEmpty
          sx={{
            height: '2.1rem',
          }}
        >
          <MenuItem value="">
            <em>Select user for their balance</em>
          </MenuItem>
          {usersData.map((user) => (
            <MenuItem key={user.id} value={user.id}>
              {user.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}