import React from 'react';
import { createRoot } from 'react-dom/client';
import { act, fireEvent } from '@testing-library/react';

import { LoginForm } from './index';

const defaultProps = {
  fetchEmails: jest.fn(),
  emailAddToList: jest.fn(),
  emails: [],
};

const mountForm = (props = {}) => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  let instance = null;
  const root = createRoot(container);

  act(() => {
    root.render(
      <LoginForm
        {...defaultProps}
        {...props}
        ref={(component) => {
          instance = component;
        }}
      />,
    );
  });

  return {
    container,
    instance,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
};

const getInput = (container, name) => container.querySelector(`input[name="${name}"]`);

describe('LoginForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('рендерит поля формы и кнопку отправки', () => {
    const { container, unmount } = mountForm();

    expect(getInput(container, 'email')).not.toBeNull();
    expect(getInput(container, 'password')).not.toBeNull();
    expect(getInput(container, 'checkbox')).not.toBeNull();
    expect(container.querySelector('button.login-form__submit').textContent).toBe('Зарегистрироваться');

    unmount();
  });

  it('запрашивает список email при монтировании', () => {
    const { unmount } = mountForm();
    expect(defaultProps.fetchEmails).toHaveBeenCalledTimes(1);
    unmount();
  });

  it('обновляет email при вводе', () => {
    const { container, instance, unmount } = mountForm();

    fireEvent.change(getInput(container, 'email'), {
      target: { name: 'email', type: 'email', value: 'a@b.c' },
    });

    expect(instance.state.email).toBe('a@b.c');
    unmount();
  });

  it('обновляет пароль при вводе', () => {
    const { container, instance, unmount } = mountForm();

    fireEvent.change(getInput(container, 'password'), {
      target: { name: 'password', type: 'password', value: 'secret' },
    });

    expect(instance.state.password).toBe('secret');
    unmount();
  });

  it('переключает чекбокс', () => {
    const { container, instance, unmount } = mountForm();

    fireEvent.click(getInput(container, 'checkbox'));

    expect(instance.state.checkbox).toBe(true);
    unmount();
  });

  it('меняет валюту', () => {
    const { container, instance, unmount } = mountForm();

    fireEvent.click(container.querySelector('#radio--E'));

    expect(instance.state.selectedCurrency).toBe('currency--E');
    unmount();
  });

  it('показывает ошибку при невалидном email', () => {
    const { container, instance, unmount } = mountForm();

    act(() => {
      instance.setState({ email: 'bad' });
    });
    fireEvent.submit(container.querySelector('form'));

    expect(instance.state.emailError).toBe('Неверный email');
    expect(defaultProps.emailAddToList).not.toHaveBeenCalled();
    unmount();
  });

  it('показывает ошибку при коротком пароле', () => {
    const { container, instance, unmount } = mountForm();

    act(() => {
      instance.setState({ email: 'user@test.com', password: '12' });
    });
    fireEvent.submit(container.querySelector('form'));

    expect(instance.state.passwordError).toBe('Неверный пароль');
    expect(defaultProps.emailAddToList).not.toHaveBeenCalled();
    unmount();
  });

  it('показывает ошибку если чекбокс не отмечен', () => {
    const { container, instance, unmount } = mountForm();

    act(() => {
      instance.setState({
        email: 'user@test.com',
        password: '1234',
        emailValid: true,
        passwordValid: true,
        checkbox: false,
      });
    });
    fireEvent.submit(container.querySelector('form'));

    expect(instance.state.checkboxError).toBe('Примите соглашение об оказании услуг');
    expect(defaultProps.emailAddToList).not.toHaveBeenCalled();
    unmount();
  });

  it('показывает ошибку при дубликате email', () => {
    const { container, instance, unmount } = mountForm({
      emails: [{
        id: 1, email: 'user@test.com', currency: 'currency--P', password: 'x',
      }],
    });

    act(() => {
      instance.setState({
        email: 'user@test.com',
        password: '1234',
        checkbox: true,
        emailValid: true,
        passwordValid: true,
      });
    });
    fireEvent.submit(container.querySelector('form'));

    expect(instance.state.emailCopyError).toBe('Учётная запись с указанным e-mail уже существует');
    expect(defaultProps.emailAddToList).not.toHaveBeenCalled();
    unmount();
  });

  it('добавляет email при валидных данных', () => {
    const { container, instance, unmount } = mountForm();

    act(() => {
      instance.setState({
        email: 'new@test.com',
        password: '1234',
        checkbox: true,
        emailValid: true,
        passwordValid: true,
        selectedCurrency: 'currency--S',
      });
    });
    fireEvent.submit(container.querySelector('form'));

    expect(defaultProps.emailAddToList).toHaveBeenCalledWith({
      id: 101,
      email: 'new@test.com',
      currency: 'currency--S',
      password: '1234',
    });
    unmount();
  });

  it('сбрасывает ошибки при фокусе на поле', () => {
    const { container, instance, unmount } = mountForm();

    act(() => {
      instance.setState({ emailError: 'Неверный email', passwordError: 'Неверный пароль', checkboxError: 'err' });
    });
    fireEvent.focus(getInput(container, 'email'));

    expect(instance.state.emailError).toBe('');
    expect(instance.state.passwordError).toBe('');
    expect(instance.state.checkboxError).toBe('');
    unmount();
  });
});
