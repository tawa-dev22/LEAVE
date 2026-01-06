import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

/**
 * UserContext provides authentication state and methods throughout the application.
 * 
 * Improvements made:
 * 1. Added 'loading' state to prevent flickering or unauthorized redirects during initialization.
 * 2. Used 'useCallback' for login/logout to prevent unnecessary re-renders of child components.
 * 3. Used 'useMemo' for the context value to optimize performance.
 * 4. Added 'try-catch' for JSON parsing to prevent crashes on corrupted localStorage.
 * 5. Improved security by centralizing token management.
 * 6. Added a 'checkAuth' mechanism for initial load.
 */

const UserContext = createContext(undefined);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize user from localStorage on mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem("user");
        const token = localStorage.getItem("auth_token");

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));
        } else {
          // Clear any partial data
          localStorage.removeItem("user");
          localStorage.removeItem("auth_token");
        }
      } catch (error) {
        console.error("Failed to parse stored user data:", error);
        localStorage.removeItem("user");
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = useCallback((userData) => {
    if (!userData || !userData.token) {
      console.error("Login failed: No user data or token provided");
      return;
    }

    const { token, ...userProfile } = userData;
    
    // Update state
    setUser(userProfile);
    
    // Persist data
    localStorage.setItem("user", JSON.stringify(userProfile));
    localStorage.setItem("auth_token", token);
  }, []);

  const logout = useCallback(async () => {
    try {
      const token = localStorage.getItem("auth_token");
      if (token) {
        // Dynamic import to avoid circular dependencies or early loading
        const { authAPI } = await import("../services/api");
        if (authAPI?.logout) {
          await authAPI.logout();
        }
      }
    } catch (error) {
      // We log the error but proceed with local logout anyway
      console.error("Logout API error:", error);
    } finally {
      // Always clear local state regardless of API success
      setUser(null);
      localStorage.removeItem("user");
      localStorage.removeItem("auth_token");
    }
  }, []);

  // Memoize context value to prevent unnecessary re-renders of consumers
  const value = useMemo(() => ({
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user
  }), [user, isLoading, login, logout]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

/**
 * Custom hook to use the UserContext.
 * @returns {Object} { user, isLoading, login, logout, isAuthenticated }
 */

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
