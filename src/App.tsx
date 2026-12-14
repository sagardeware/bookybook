/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VintageNotebook } from './components/VintageNotebook';
import { PORTFOLIO_DATA } from './data/portfolioData';

export default function App() {
  return <VintageNotebook data={PORTFOLIO_DATA} />;
}
