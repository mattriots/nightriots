import { fireEvent, render, screen } from '@testing-library/react';
import Navbar from './Navbar';
import topSongs from '../data/topSongs';

afterEach(() => jest.restoreAllMocks());

test('shows a song from the list as soon as the page loads', () => {
   jest.spyOn(Math, 'random').mockReturnValue(0);
   render(<Navbar />);
   expect(screen.getByText(`Song of the Moment: ${topSongs[0]}`)).toBeTruthy();
});

test('can reach the last song in the list', () => {
   jest.spyOn(Math, 'random').mockReturnValue(0.999);
   render(<Navbar />);
   expect(screen.getByText(`Song of the Moment: ${topSongs[topSongs.length - 1]}`)).toBeTruthy();
});

test('keeps the same song when the menu opens', () => {
   const random = jest.spyOn(Math, 'random').mockReturnValue(0);
   const { container } = render(<Navbar />);
   random.mockReturnValue(0.999);
   // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
   fireEvent.click(container.querySelector('svg').parentElement);
   expect(screen.getByText(`Song of the Moment: ${topSongs[0]}`)).toBeTruthy();
});
