import { useState } from 'react';
import './DateValidator.css';

const DateValidator = () => {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [result, setResult] = useState('');
  const [isValid, setIsValid] = useState(null);

  const validateDate = () => {
    // Reset kết quả
    setResult('');
    setIsValid(null);

    // Kiểm tra input rỗng
    if (!day || !month || !year) {
      setResult('Vui lòng nhập đầy đủ ngày, tháng, năm!');
      setIsValid(false);
      return;
    }

    const dayNum = parseInt(day);
    const monthNum = parseInt(month);
    const yearNum = parseInt(year);

    // Kiểm tra giá trị hợp lệ
    if (isNaN(dayNum) || isNaN(monthNum) || isNaN(yearNum)) {
      setResult('Vui lòng nhập số hợp lệ!');
      setIsValid(false);
      return;
    }

    // Kiểm tra phạm vi cơ bản
    if (monthNum < 1 || monthNum > 12) {
      setResult('Tháng phải từ 1 đến 12!');
      setIsValid(false);
      return;
    }

    if (yearNum < 1 || yearNum > 9999) {
      setResult('Năm phải từ 1 đến 9999!');
      setIsValid(false);
      return;
    }

    if (dayNum < 1 || dayNum > 31) {
      setResult('Ngày phải từ 1 đến 31!');
      setIsValid(false);
      return;
    }

    // Kiểm tra số ngày trong tháng
    const daysInMonth = getDaysInMonth(monthNum, yearNum);
    if (dayNum > daysInMonth) {
      setResult(`Tháng ${monthNum} năm ${yearNum} chỉ có ${daysInMonth} ngày!`);
      setIsValid(false);
      return;
    }

    // Tạo đối tượng Date để kiểm tra
    const date = new Date(yearNum, monthNum - 1, dayNum);
    
    if (date.getFullYear() === yearNum && 
        date.getMonth() === monthNum - 1 && 
        date.getDate() === dayNum) {
      
      const dayOfWeek = getDayOfWeek(date.getDay());
      setResult(`Ngày ${day}/${month}/${year} là hợp lệ! Đó là ngày ${dayOfWeek}.`);
      setIsValid(true);
    } else {
      setResult('Ngày tháng năm không hợp lệ!');
      setIsValid(false);
    }
  };

  const getDaysInMonth = (month, year) => {
    return new Date(year, month, 0).getDate();
  };

  const getDayOfWeek = (dayIndex) => {
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    return days[dayIndex];
  };

  const isLeapYear = (year) => {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  };

  const clearForm = () => {
    setDay('');
    setMonth('');
    setYear('');
    setResult('');
    setIsValid(null);
  };

  const getCurrentDate = () => {
    const today = new Date();
    setDay(today.getDate().toString());
    setMonth((today.getMonth() + 1).toString());
    setYear(today.getFullYear().toString());
  };

  return (
    <div className="date-validator">
      <div className="container">
        <h1 className="title">🗓️ Kiểm Tra Ngày Tháng Năm</h1>
        
        <div className="form-container">
          <div className="input-group">
            <div className="input-field">
              <label htmlFor="day">Ngày</label>
              <input
                id="day"
                type="number"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                placeholder="DD"
                min="1"
                max="31"
              />
            </div>
            
            <div className="input-field">
              <label htmlFor="month">Tháng</label>
              <input
                id="month"
                type="number"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                placeholder="MM"
                min="1"
                max="12"
              />
            </div>
            
            <div className="input-field">
              <label htmlFor="year">Năm</label>
              <input
                id="year"
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="YYYY"
                min="1"
                max="9999"
              />
            </div>
          </div>

          <div className="button-group">
            <button onClick={validateDate} className="btn btn-primary">
              Kiểm Tra
            </button>
            <button onClick={getCurrentDate} className="btn btn-secondary">
              Ngày Hôm Nay
            </button>
            <button onClick={clearForm} className="btn btn-clear">
              Xóa
            </button>
          </div>

          {result && (
            <div className={`result ${isValid ? 'valid' : 'invalid'}`}>
              <div className="result-icon">
                {isValid ? '✅' : '❌'}
              </div>
              <div className="result-text">
                {result}
              </div>
            </div>
          )}

          {year && !isNaN(parseInt(year)) && (
            <div className="info-section">
              <h3>Thông tin thêm:</h3>
              <p>
                Năm {year} {isLeapYear(parseInt(year)) ? 'là' : 'không phải là'} năm nhuận
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateValidator;