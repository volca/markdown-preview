const gulp = require('gulp');
const rename = require('gulp-rename');

gulp.task('lib', function (done) {
  const tasks = [
    gulp.src('node_modules/marked-highlight/lib/index.cjs')
      .pipe(rename('index.js'))
      .pipe(gulp.dest('js/marked-highlight')),

    gulp.src('node_modules/marked-gfm-heading-id/lib/index.umd.js')
      .pipe(rename('index.umd.js'))
      .pipe(gulp.dest('js/marked-gfm-heading-id')),

    gulp.src('node_modules/katex/dist/katex-swap.css')
      .pipe(gulp.dest('css')),

    gulp.src('node_modules/katex/dist/fonts/*', { encoding: false })
      .pipe(gulp.dest('css/fonts')),

    gulp.src([
      'node_modules/jquery/dist/jquery.js',
      'node_modules/marked/lib/marked.umd.js',
      'node_modules/mermaid/dist/mermaid.min.js',
      'node_modules/katex/dist/katex.min.js'
    ]).pipe(gulp.dest('js'))
  ];

  const { finished } = require('stream/promises');
  Promise.all(tasks.map(stream => finished(stream)))
    .then(() => done())
    .catch(done);
});
