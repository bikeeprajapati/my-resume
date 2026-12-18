import { describe, expect, it } from 'vitest';
import { rewriteReadmeRelativeUrls } from '@/lib/markdown';

describe('Task 3 README markdown URL rewriting', () => {
  it('rewrites relative image and document links to GitHub raw and blob URLs', () => {
    const input = [
      '# Architecture',
      '![arch](./docs/arch.png)',
      '![banner](assets/banner.svg)',
      '[Setup Guide](docs/setup.md)',
      '[Live Site](https://bikeeprajapati.com.np)',
      '[Section](#overview)',
      '[Email](mailto:workwithbikee@gmail.com)',
    ].join('\n');

    const output = rewriteReadmeRelativeUrls(input, 'bikeeprajapati', 'Mail-agent', 'main');

    expect(output).toContain(
      '![arch](https://raw.githubusercontent.com/bikeeprajapati/Mail-agent/main/docs/arch.png)'
    );
    expect(output).toContain(
      '![banner](https://raw.githubusercontent.com/bikeeprajapati/Mail-agent/main/assets/banner.svg)'
    );
    expect(output).toContain(
      '[Setup Guide](https://github.com/bikeeprajapati/Mail-agent/blob/main/docs/setup.md)'
    );
    expect(output).toContain('[Live Site](https://bikeeprajapati.com.np)');
    expect(output).toContain('[Section](#overview)');
    expect(output).toContain('[Email](mailto:workwithbikee@gmail.com)');
  });
});
