// WeakMap (keys must be objects, garbage collectable)
function createUserCache() {
    const cache = new WeakMap();
    
    function addUser(user, data) {
        cache.set(user, data);
    }
    
    function getUserData(user) {
        return cache.get(user);
    }
    
    return { addUser, getUserData };
}

const userCache = createUserCache();
const userObj = { id: 1, name: "Alice" };
userCache.addUser(userObj, { lastLogin: "2026-04-28" });
console.log(userCache.getUserData(userObj)); 