package com.ieee.service;

import org.springframework.stereotype.Component;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Component
public class ThreadExampleShe {
    private int nextId = 1;
    private final List<ThreadData> threadDataList = new ArrayList<>();

    public static class ThreadData {
        private final int id;
        private final long elapsedTime;

        public ThreadData(int id, long elapsedTime) {
            this.id = id;
            this.elapsedTime = elapsedTime;
        }

        public int getId() {
            return id;
        }

        public long getElapsedTime() {
            return elapsedTime;
        }

        @Override
        public String toString() {
            return "ThreadData{" +
                    "id=" + id +
                    ", elapsedTime=" + elapsedTime +
                    '}';
        }
    }

    public List<ThreadData> generateThreadData() {
        for (int i = 0; i < 10; i++) {
            long elapsedTime = performTimeConsumingOperation();
            threadDataList.add(new ThreadData(nextId++, elapsedTime));
        }
        return threadDataList;
    }

    private long performTimeConsumingOperation() {
        Random random = new Random();
        int randomIterations = random.nextInt(1001) + 100000;
        long startTime = System.currentTimeMillis();
        for (int j = 0; j < randomIterations; j++) {
            Math.sin(random.nextDouble());
        }
        long endTime = System.currentTimeMillis();
        return endTime - startTime;
    }

    public List<ThreadData> getThreadDataList() {
        return threadDataList;
    }
}

