export const getId = (item) => {
    if (!item) return '';
  
    if (typeof item === 'object') {
      return (item._id || item.id || '').toString();
    }
  
    return item.toString();
  };