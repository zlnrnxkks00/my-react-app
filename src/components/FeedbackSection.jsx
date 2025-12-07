import { useState } from "react";
import Button from "./Button/Button.jsx";

export default function FeedbackSection({ onBack }) {
  const [name, setName] = useState("");
  const [hasError, setHasError] = useState(false);
  const [reason, setReason] = useState("help");

  function handleNameChange(event) {
    const value = event.target.value;
    setName(value);
    setHasError(value.trim().length === 0);
  }

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Отправка формы:", { name, reason });
  }

  return (
    <section>
      <h3>Обратная связь</h3>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Ваше имя</label>
        <input
          type="text"
          id="name"
          className="control"
          autoComplete="name"
          style={{
            border: hasError ? "1px solid red" : null,
          }}
          value={name}
          onChange={handleNameChange}
        />

        <label htmlFor="reason">Причина обращения</label>
        <select
          id="reason"
          className="control"
          autoComplete="off"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        >
          <option value="error">ошибка</option>
          <option value="help">нужна помощь</option>
          <option value="suggest">предложения</option>
        </select>

        <pre>
          Name: {name}
          <br />
          Reason: {reason}
        </pre>

        <Button type="submit">отправить</Button>
      </form>

      <Button type="button" onClick={onBack}>
        На главную
      </Button>
    </section>
  );
}
