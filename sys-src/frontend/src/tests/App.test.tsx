import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';
import { MemoryRouter, Routes, Route } from 'react-router';

beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((msg, ...args) => {
    if (
      typeof msg === "string" &&
      msg.includes("React Router Future Flag Warning")
    ) return;
    console.warn(msg, ...args);
  });
});

function DummyPage() {
  return <div>Dummy Page</div>
}

describe('App Component', () => {
  test('renders App with Outlet', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<DummyPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Dummy Page')).toBeInTheDocument()
  })

  test('App contains div wrapper', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<DummyPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    const divElement = container.querySelector('div')
    expect(divElement).toBeInTheDocument()
  })
})