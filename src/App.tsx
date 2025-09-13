import Input from "./components/Input";
import Button from "./components/Button";
import { useState } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });

  // Универсальный обработчик изменений
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Обработчик отправки формы
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // предотвращаем перезагрузку страницы
    alert(`User: ${formData.name}, Password: ${formData.password}`);
  };

  // Обработчик сброса формы
  const handleReset = () => {
    setFormData({
      name: "",
      password: "",
    });
  };

  return (
    <form className="form-block" onSubmit={handleSubmit} onReset={handleReset}>
      <Input
        type="text"
        placeholder="Enter your login"
        name="name"
        value={formData.name}
        onChange={handleChange}
        className="input-form"
        autoComplete="username"
        required
      />
      <Input
        type="password"
        placeholder="Enter your password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        className="input-form"
        autoComplete="current-password"
        required
      />
      <div className="buttons">
        <Button type="submit" text="Login" className="btn" />
        <Button type="reset" text="Reset" className="btn" />
      </div>
    </form>
  );
};

export default App;
