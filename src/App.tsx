import React, { useState } from 'react';

const DAYS = ['月', '火', '水', '木', '金', '土', '日'];
const HOURS = Array.from({ length: 15 }, (_, i) => i + 8);

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [schedule, setSchedule] = useState<Record<string, Task>>({});

  const handleCellClick = (day: string, hour: number) => {
    const key = `${day}-${hour}`;
    const existingTask = schedule[key];

    if (existingTask) {
      setSchedule({
        ...schedule,
        [key]: { ...existingTask, completed: !existingTask.completed }
      });
    } else {
      const text = window.prompt(`${day}曜日 ${hour}:00 の予定を入力:`);
      if (text?.trim()) {
        setSchedule({
          ...schedule,
          [key]: { id: Date.now(), text, completed: false }
        });
      }
    }
  };

  const deleteTask = (e: React.MouseEvent, key: string) => {
    e.stopPropagation();
    const newSchedule = { ...schedule };
    delete newSchedule[key];
    setSchedule(newSchedule);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', color: '#333' }}>
      <h1 style={{ textAlign: 'center' }}>一週間のスケジュール</h1>
      <p style={{ textAlign: 'center', fontSize: '14px', color: '#666' }}>
        マスをクリック：追加 / 完了切り替え | ×ボタン：削除
      </p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '60px repeat(7, 1fr)', 
        backgroundColor: '#ddd',
        gap: '1px',
        border: '1px solid #ddd'
      }}>
        <div style={{ backgroundColor: '#f4f4f4', padding: '10px', textAlign: 'center' }}>時間</div>
        {DAYS.map(day => (
          <div key={day} style={{ backgroundColor: '#f4f4f4', padding: '10px', textAlign: 'center', fontWeight: 'bold' }}>
            {day}
          </div>
        ))}

        {HOURS.map(hour => (
          <React.Fragment key={hour}>
            <div style={{ 
              backgroundColor: '#f9f9f9', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontSize: '12px',
              height: '60px'
            }}>
              {hour}:00
            </div>

            {DAYS.map(day => {
              const key = `${day}-${hour}`;
              const task = schedule[key];
              return (
                <div
                  key={key}
                  onClick={() => handleCellClick(day, hour)}
                  style={{
                    backgroundColor: task ? (task.completed ? '#e2e8f0' : '#dbeafe') : '#fff',
                    padding: '4px',
                    position: 'relative',
                    cursor: 'pointer',
                    height: '60px',
                    opacity: task?.completed ? 0.4 : 1,
                    transition: '0.2s',
                    overflow: 'hidden'
                  }}
                >
                  {task && (
                    <>
                      <div style={{ 
                        fontSize: '11px', 
                        fontWeight: 'bold',
                        textDecoration: task.completed ? 'line-through' : 'none' 
                      }}>
                        {task.text}
                      </div>
                      <button
                        onClick={(e) => deleteTask(e, key)}
                        style={{
                          position: 'absolute',
                          top: '2px',
                          right: '2px',
                          border: 'none',
                          background: '#ff4d4f',
                          color: 'white',
                          borderRadius: '50%',
                          width: '16px',
                          height: '16px',
                          fontSize: '10px',
                          cursor: 'pointer'
                        }}
                      >
                        ×
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}