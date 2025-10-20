import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useGetCurrentUserQuery } from '@/services/authApi';
import { useGetRoleModulesQuery } from '@/services/rolesApi';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken'));
  const [userPermissions, setUserPermissions] = useState({});

  // التحقق من المستخدم الحالي - فقط إذا لم يكن لدينا بيانات مستخدم
  const { data: currentUser, isLoading, error } = useGetCurrentUserQuery(undefined, {
    skip: !token || !!user, // لا تتحقق من المستخدم إذا كان لدينا بيانات أو لم يكن هناك توكن
  });

  // جلب صلاحيات المستخدم إذا كان لديه دور
  const { data: roleModules, isLoading: isLoadingPermissions } = useGetRoleModulesQuery(
    user?.roleId, 
    { skip: !user?.roleId }
  );

  useEffect(() => {
    if (token) {
      console.log('🔄 AuthContext - Token changed, setting authenticated');
      setIsAuthenticated(true);
    } else {
      console.log('🔄 AuthContext - Token removed, setting unauthenticated');
      setIsAuthenticated(false);
      setUser(null);
    }
  }, [token]);

  useEffect(() => {
    if (currentUser && !user) {
      console.log('🔄 AuthContext - currentUser changed (fallback):', currentUser);
      console.log('🔄 AuthContext - currentUser structure:', {
        data: currentUser.data,
        user: currentUser.data?.user,
        directUser: currentUser,
        keys: Object.keys(currentUser)
      });
      
      // استخراج بيانات المستخدم من data.user إذا كانت موجودة
      const userData = currentUser.data?.user || currentUser;
      
      console.log('✅ AuthContext - Setting user data from fallback API:', userData);
      setUser(userData);
      setIsAuthenticated(true);
    }
  }, [currentUser, user]);

  // تحديث صلاحيات المستخدم عند تغيير الدور
  useEffect(() => {
    if (roleModules) {
      console.log('🔄 AuthContext - roleModules changed:', roleModules);
      // تحقق من أن البيانات مختلفة قبل التحديث
      if (JSON.stringify(roleModules) !== JSON.stringify(userPermissions)) {
        console.log('✅ AuthContext - Updating user permissions');
        setUserPermissions(roleModules);
      } else {
        console.log('⏭️ AuthContext - Permissions unchanged, skipping update');
      }
    } else {
      console.log('🔄 AuthContext - No roleModules data');
    }
  }, [roleModules, userPermissions]);

  useEffect(() => {
    if (error && token && !user) {
      // إذا كان هناك خطأ في التحقق من المستخدم، قم بتسجيل الخروج
      console.log('❌ AuthContext - Error in currentUser query, logging out');
      logout();
    }
  }, [error, token, user]);

  const login = (newToken, userData = null) => {
    console.log('🔄 AuthContext - Login called with token and userData:', { newToken, userData });
    
    localStorage.setItem('authToken', newToken);
    setToken(newToken);
    setIsAuthenticated(true);
    
    // إذا تم تمرير بيانات المستخدم، احفظها مباشرة
    if (userData) {
      console.log('✅ AuthContext - Setting user data from login:', userData);
      setUser(userData);
    }
  };

  const logout = () => {
    console.log('🔄 AuthContext - Logout called');
    localStorage.removeItem('authToken');
    setToken(null);
    setIsAuthenticated(false);
    setUser(null);
    setUserPermissions({});
  };

  // دالة للتحقق من الصلاحيات
  const hasPermission = (moduleName, pageName, permission) => {
    
    if (!userPermissions || !userPermissions[moduleName] || !userPermissions[moduleName].pages) {
      return false;
    }
    
    const page = userPermissions[moduleName].pages[pageName];
    if (!page || !page.permissions) {
      return false;
    }
    
    const hasPermission = page.permissions[permission] === true;
    
    return hasPermission;
  };

  // دالة للتحقق من إمكانية الوصول للصفحة
  const canAccessPage = (moduleName, pageName) => {
    const result = hasPermission(moduleName, pageName, 'canView');
    return result;
  };

  // دالة للتحقق من إمكانية الإضافة
  const canCreate = (moduleName, pageName) => {
    return hasPermission(moduleName, pageName, 'canCreate');
  };

  // دالة للتحقق من إمكانية التعديل
  const canUpdate = (moduleName, pageName) => {
    return hasPermission(moduleName, pageName, 'canUpdate');
  };

  // دالة للتحقق من إمكانية الحذف
  const canDelete = (moduleName, pageName) => {
    return hasPermission(moduleName, pageName, 'canDelete');
  };

  // دالة للتحقق من إمكانية التصدير
  const canExport = (moduleName, pageName) => {
    return hasPermission(moduleName, pageName, 'canExport');
  };

  // دالة للتحقق من إمكانية الاستيراد
  const canImport = (moduleName, pageName) => {
    return hasPermission(moduleName, pageName, 'canImport');
  };

  const value = {
    isAuthenticated,
    user,
    token,
    isLoading,
    isLoadingPermissions,
    userPermissions,
    login,
    logout,
    hasPermission,
    canAccessPage,
    canCreate,
    canUpdate,
    canDelete,
    canExport,
    canImport,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
