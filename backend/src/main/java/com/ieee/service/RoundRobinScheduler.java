package com.ieee.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import java.util.ArrayList;
import java.util.List;

@Component
public class RoundRobinScheduler {

    @Autowired
    private ThreadExampleShe threadExampleShe;

    private final List<ThreadExampleShe.ThreadData> vmList = new ArrayList<>();
    private final List<ThreadExampleShe.ThreadData> containerList = new ArrayList<>();

    public void roundRobinScheduling() {
        List<ThreadExampleShe.ThreadData> threadDataList = threadExampleShe.generateThreadData();
        int containerIndex = 0;
        int vmIndex = 0;

        for (ThreadExampleShe.ThreadData task : threadDataList) {
            if (task.getElapsedTime() < 30) {
                containerList.add(task);
                containerIndex = (containerIndex + 1) % 3;
            } else {
                vmList.add(task);
                vmIndex = (vmIndex + 1) % 2;
            }
        }
    }

    public List<ThreadExampleShe.ThreadData> getVmList() {
        return vmList;
    }

    public List<ThreadExampleShe.ThreadData> getContainerList() {
        return containerList;
    }
}