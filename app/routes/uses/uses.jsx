import { baseMeta } from '~/utils/meta';
export const meta = () =>
  baseMeta({ title: 'Toolkit', description: 'Tools I use for engineering and research.' });
export function Uses() {
  return (
    <section className="page">
      <h1>
        My <em>toolkit</em>
      </h1>
      <h3>Backend services</h3>
      <p>
        I use Django for Python applications, Tokio for asynchronous Rust services and
        PostgreSQL for relational data.
      </p>
      <h3>Systems programming</h3>
      <p>
        I work in C, C++ and x86 assembly for kernel projects. For TocinLang, I use CMake to
        build the compiler and LLVM to generate executable code.
      </p>
      <h3>Machine learning</h3>
      <p>
        I use PyTorch for experiments and vLLM for model serving on Google Cloud, where I work
        with quantization, tensor parallelism and KV cache settings.
      </p>
    </section>
  );
}
