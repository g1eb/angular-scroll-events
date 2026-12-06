var gulp = require('gulp');
var concat = require('gulp-concat');
var uglify = require('gulp-uglify');

function build() {
  return gulp.src('src/*.js')
    .pipe(uglify())
    .pipe(concat('scroll-events.min.js'))
    .pipe(gulp.dest('./dist'));
}

function watch() {
  return gulp.watch('src/**/*.+(js|html|css)', build);
}

exports.build = build;
exports.watch = watch;
exports.default = build;
