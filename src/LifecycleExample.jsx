import { useState, useEffect } from 'react';

function LifecycleExample() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  // 1. MOUNTING - Chạy một lần khi component được tạo
  useEffect(() => {
    console.log('1. MOUNTING - Component được tạo');
    return () => {
      console.log('UNMOUNTING - Component bị xoá');
    };
  }, []); // Dependency array rỗng = chỉ chạy 1 lần

  // 2. UPDATING - Chạy khi count thay đổi
  useEffect(() => {
    console.log('2. UPDATING - Count thay đổi:', count);
  }, [count]); // Chạy khi count thay đổi

  // 3. UPDATING - Chạy khi name thay đổi
  useEffect(() => {
    console.log('3. UPDATING - Name thay đổi:', name);
  }, [name]); // Chạy khi name thay đổi

  // 4. Chạy sau mỗi render (MOUNTING + UPDATING)
  useEffect(() => {
    console.log('4. AFTER RENDER - Component vừa render');
  }); // Không có dependency array = chạy sau mỗi render

  // 5. Cleanup function - Chạy trước khi component unmount hoặc trước khi effect chạy lại
  useEffect(() => {
    console.log('5. SETUP - Thiết lập listener');
    
    const handleResize = () => {
      console.log('Window resized');
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      console.log('5. CLEANUP - Xoá listener');
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc' }}>
      <h2>React Lifecycle Example</h2>
      
      <div>
        <h3>Count: {count}</h3>
        <button onClick={() => setCount(count + 1)}>Increment Count</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Name: {name}</h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div style={{ marginTop: '20px' }}>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? 'Hide' : 'Show'} Child Component
        </button>
      </div>

      {isVisible && <ChildComponent />}

      <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
        <p>Mở Console (F12) để xem lifecycle logs</p>
      </div>
    </div>
  );
}

// Child component để minh hoạ mounting/unmounting
function ChildComponent() {
  useEffect(() => {
    console.log('CHILD - MOUNTING');
    return () => {
      console.log('CHILD - UNMOUNTING');
    };
  }, []);

  return (
    <div style={{ padding: '10px', backgroundColor: '#f0f0f0', marginTop: '10px' }}>
      <p>Child Component (Xem console khi ẩn/hiện component này)</p>
    </div>
  );
}

export default LifecycleExample;
