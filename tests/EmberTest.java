package com.jeremykenedy.emberbed;

import java.util.Arrays;
import java.util.Random;

public final class EmberTest {
  private static void check(boolean condition) {
    if (!condition) throw new AssertionError();
  }

  public static void main(String[] args) {
    String[] values = new String[EmberOptions.SCHEMA.length];
    for (int row = 0; row < values.length; row++) values[row] = EmberOptions.SCHEMA[row][2];
    EmberOptions defaults = new EmberOptions(values, new Random(1), false);
    check(
        defaults.palette == 0
            && defaults.density == 1
            && defaults.speed == 1
            && defaults.brightness == 1);
    check(!EmberOptions.supported(null, "random"));
    check(!EmberOptions.supported("palette", null));
    check(!EmberOptions.supported("palette", "invalid"));
    check(!EmberOptions.supported("randomize_all", "random"));
    check(EmberOptions.supported("randomize_all", "true"));
    check(EmberOptions.supported("randomize_all", "false"));
    for (int row = 0; row < values.length; row++) {
      String[] spec = EmberOptions.SCHEMA[row];
      check(EmberOptions.row(spec[0]) == row);
      for (int option = 3; option < spec.length; option++) {
        values[row] = spec[option];
        check(EmberOptions.supported(spec[0], values[row]));
        EmberOptions resolved = new EmberOptions(values, new Random(1), false);
        check(resolved.speed > 0 && resolved.brightness > 0);
      }
      values[row] = null;
      EmberOptions fallback = new EmberOptions(values, new Random(1), false);
      check(fallback.speed > 0);
      values[row] = spec[2];
      check(EmberOptions.supported(spec[0], "random"));
    }
    Arrays.fill(values, "random");

    boolean slow = false, fast = false;
    for (int seed = 0; seed < 100; seed++) {
      EmberOptions opts = new EmberOptions(values, new Random(seed * 73), seed % 2 == 0);
      check(opts.palette >= 0 && opts.palette <= 2 && opts.density >= 0 && opts.density <= 2);
      slow |= opts.speed < 1;
      fast |= opts.speed > 1;
    }
    check(slow && fast);
    values[0] = "invalid";
    check(new EmberOptions(values, new Random(5), false).palette == 0);
  }
}
