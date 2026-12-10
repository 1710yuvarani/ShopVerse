import { createContext, useContext } from "react";
import { useState } from "react";

export const AuthContext = createContext();

function AuthProvider({children}) {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("loggedInUser");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;