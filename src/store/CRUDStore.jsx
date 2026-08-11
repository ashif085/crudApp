import { configureStore } from '@reduxjs/toolkit'
import userSlice from './Slice/UserSlice'
import { userList } from '../data/Data'

const userStorage = 'users';

const loadUsers = () => {
  try {
    const savedUsers = localStorage.getItem(userStorage );
    return savedUsers ? JSON.parse(savedUsers) : userList;
  } catch {
    return userList;
  }
}

const store = configureStore({
  reducer: {

   users : userSlice, 
  },
  preloadedState: {
    users: loadUsers(),
  },
})

store.subscribe(() => {
  localStorage.setItem(userStorage , JSON.stringify(store.getState().users));
})

export default store
